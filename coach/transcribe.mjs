import { execFile } from "node:child_process"
import { existsSync } from "node:fs"
import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { promisify } from "node:util"

const execFileAsync = promisify(execFile)

const MAX_AUDIO_BYTES = 10 * 1024 * 1024
const FFMPEG_TIMEOUT_MS = 30_000
const WHISPER_TIMEOUT_MS = 60_000

const AUDIO_EXTENSIONS = {
  "audio/webm": "webm",
  "audio/ogg": "ogg",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/mpeg": "mp3",
  "audio/mp4": "m4a",
}

export class DictationError extends Error {
  constructor(code, message, status) {
    super(message)
    this.name = "DictationError"
    this.code = code
    this.status = status
  }
}

// Lê o ambiente sob demanda: o server.mjs carrega o .env depois dos imports.
function config() {
  return {
    whisperBin: process.env.WHISPER_BIN ?? "",
    whisperModel: process.env.WHISPER_MODEL ?? "",
    ffmpegBin: process.env.FFMPEG_BIN ?? "ffmpeg",
  }
}

export function isDictationConfigured() {
  const { whisperBin, whisperModel } = config()
  return Boolean(
    whisperBin &&
      whisperModel &&
      existsSync(whisperBin) &&
      existsSync(whisperModel),
  )
}

export function dictationUnavailableMessage() {
  return "Ditado local não configurado. Defina WHISPER_BIN e WHISPER_MODEL no .env e reinicie o coach."
}

export async function transcribeAudio(buffer, contentType) {
  if (!isDictationConfigured()) {
    throw new DictationError(
      "dictation_unavailable",
      dictationUnavailableMessage(),
      503,
    )
  }
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new DictationError(
      "empty_audio",
      "Nenhum áudio foi gravado. Tente de novo.",
      400,
    )
  }
  if (buffer.length > MAX_AUDIO_BYTES) {
    throw new DictationError(
      "audio_too_large",
      "O áudio ficou longo demais. Tente uma resposta mais curta.",
      413,
    )
  }

  const mime = String(contentType ?? "")
    .split(";")[0]
    .trim()
    .toLowerCase()
  const extension = AUDIO_EXTENSIONS[mime]
  if (!extension) {
    throw new DictationError(
      "unsupported_audio",
      "Formato de áudio não suportado pelo ditado.",
      415,
    )
  }

  const { whisperBin, whisperModel, ffmpegBin } = config()
  const dir = await mkdtemp(join(tmpdir(), "estudo-ingles-ditado-"))
  const input = join(dir, `input.${extension}`)
  const wav = join(dir, "audio.wav")

  try {
    await writeFile(input, buffer)
    await execFileAsync(
      ffmpegBin,
      [
        "-y",
        "-i",
        input,
        "-ar",
        "16000",
        "-ac",
        "1",
        "-c:a",
        "pcm_s16le",
        wav,
      ],
      { timeout: FFMPEG_TIMEOUT_MS, maxBuffer: 1024 * 1024 },
    )

    const { stdout } = await execFileAsync(
      whisperBin,
      ["-m", whisperModel, "-f", wav, "-l", "en", "-nt"],
      { timeout: WHISPER_TIMEOUT_MS, maxBuffer: 1024 * 1024 },
    )
    const text = stdout
      .replace(/\[BLANK_AUDIO\]/gi, " ")
      .replace(/\s+/g, " ")
      .trim()
    if (!text) {
      throw new DictationError(
        "empty_transcript",
        "Não foi possível entender o áudio. Tente falar mais perto do microfone.",
        422,
      )
    }
    return text
  } catch (error) {
    if (error instanceof DictationError) throw error
    if (error?.killed || error?.signal === "SIGTERM") {
      throw new DictationError(
        "transcription_timeout",
        "A transcrição demorou demais. Tente de novo.",
        504,
      )
    }
    throw new DictationError(
      "transcription_failed",
      "Não foi possível transcrever o áudio. Tente de novo.",
      502,
    )
  } finally {
    await rm(dir, { recursive: true, force: true }).catch(() => {})
  }
}
