import { createServer } from "node:http"

import { requestCoach } from "./coach.mjs"
import { API_KEY, DIST, HOST, LESSON_TARGETS, MODEL, PORT } from "./config.mjs"
import {
  rateLimited,
  readBody,
  readBuffer,
  requireKey,
  sendJson,
  serveStatic,
} from "./http.mjs"
import { getRoleplayScenario, ROLEPLAY_SCENARIOS } from "./roleplay-scenarios.mjs"
import {
  countStudentTurns,
  normalizeFocus,
  normalizeTranscript,
  requestRoleplayDebrief,
  requestRoleplayTurn,
  ROLEPLAY_MAX_MESSAGE,
  ROLEPLAY_MAX_TURNS,
} from "./roleplay.mjs"
import {
  DictationError,
  isDictationConfigured,
  transcribeAudio,
} from "./transcribe.mjs"

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? HOST}`)
  const ip = req.socket.remoteAddress ?? "local"

  if (url.pathname === "/api/health" && req.method === "GET") {
    sendJson(res, 200, {
      ok: true,
      hasKey: Boolean(API_KEY),
      model: MODEL,
      lessons: Object.keys(LESSON_TARGETS),
      roleplay: true,
      dictation: isDictationConfigured(),
    })
    return
  }

  if (url.pathname === "/api/roleplay/scenarios" && req.method === "GET") {
    sendJson(res, 200, { ok: true, scenarios: ROLEPLAY_SCENARIOS })
    return
  }

  if (url.pathname === "/api/transcribe") {
    if (req.method !== "POST") {
      sendJson(res, 405, { error: "method_not_allowed" })
      return
    }
    if (rateLimited(ip)) {
      sendJson(res, 429, {
        error: "rate_limited",
        message: "Muitas tentativas seguidas. Espere um minuto.",
      })
      return
    }

    let audio
    try {
      audio = await readBuffer(req, 10 * 1024 * 1024)
    } catch {
      sendJson(res, 413, {
        error: "audio_too_large",
        message: "O áudio ficou grande demais. Tente uma resposta mais curta.",
      })
      return
    }

    try {
      const text = await transcribeAudio(audio, req.headers["content-type"])
      console.log(`POST /api/transcribe 200 (${audio.length} bytes)`)
      sendJson(res, 200, { ok: true, text })
    } catch (error) {
      const status = error instanceof DictationError ? error.status : 502
      console.log(`POST /api/transcribe ${status}`)
      sendJson(res, status, {
        error:
          error instanceof DictationError
            ? error.code
            : "transcription_failed",
        message:
          error instanceof DictationError
            ? error.message
            : "Não foi possível transcrever o áudio. Tente de novo.",
      })
    }
    return
  }

  if (url.pathname === "/api/coach") {
    if (req.method !== "POST") {
      sendJson(res, 405, { error: "method_not_allowed" })
      return
    }
    if (rateLimited(ip)) {
      sendJson(res, 429, {
        error: "rate_limited",
        message: "Muitas tentativas seguidas. Espere um minuto.",
      })
      return
    }
    if (!requireKey(res)) return

    let payload
    try {
      payload = JSON.parse(await readBody(req))
    } catch {
      sendJson(res, 400, { error: "invalid_body" })
      return
    }

    const lessonId = String(payload?.lessonId ?? "")
    const prompt = String(payload?.prompt ?? "").trim()
    const answer = String(payload?.answer ?? "").trim()
    const sessionId = String(payload?.sessionId ?? "").slice(0, 100)

    if (!LESSON_TARGETS[lessonId] || !prompt || !answer) {
      sendJson(res, 400, {
        error: "invalid_input",
        message: "Envie lessonId válido, prompt e resposta.",
      })
      return
    }
    if (prompt.length > 500 || answer.length > 2000) {
      sendJson(res, 400, {
        error: "input_too_long",
        message: "Prompt ou resposta longos demais.",
      })
      return
    }

    const result = await requestCoach({ lessonId, prompt, answer, sessionId })
    console.log(`POST /api/coach ${result.status}`)
    sendJson(res, result.status, result.body)
    return
  }

  if (url.pathname === "/api/roleplay/turn") {
    if (req.method !== "POST") {
      sendJson(res, 405, { error: "method_not_allowed" })
      return
    }
    if (rateLimited(ip)) {
      sendJson(res, 429, {
        error: "rate_limited",
        message: "Muitas tentativas seguidas. Espere um minuto.",
      })
      return
    }
    if (!requireKey(res)) return

    let payload
    try {
      payload = JSON.parse(await readBody(req, 40_000))
    } catch {
      sendJson(res, 400, { error: "invalid_body" })
      return
    }

    const scenario = getRoleplayScenario(String(payload?.scenarioId ?? ""))
    const transcript = normalizeTranscript(payload?.transcript)
    const message = String(payload?.message ?? "").trim()
    const focus = normalizeFocus(payload?.focus)
    const sessionId = String(payload?.sessionId ?? "").slice(0, 100)

    if (!scenario || !transcript) {
      sendJson(res, 400, {
        error: "invalid_input",
        message: "Cenário ou histórico inválido.",
      })
      return
    }
    if (!message) {
      sendJson(res, 400, {
        error: "invalid_input",
        message: "Escreva uma resposta antes de enviar.",
      })
      return
    }
    if (message.length > ROLEPLAY_MAX_MESSAGE) {
      sendJson(res, 400, {
        error: "input_too_long",
        message: "Resposta longa demais.",
      })
      return
    }
    if (countStudentTurns(transcript) >= ROLEPLAY_MAX_TURNS) {
      sendJson(res, 409, {
        error: "turn_limit_reached",
        message: "Esta sessão já chegou a 6 turnos.",
      })
      return
    }

    const result = await requestRoleplayTurn({
      scenario,
      transcript,
      message,
      focus,
      sessionId,
    })
    console.log(`POST /api/roleplay/turn ${result.status}`)
    sendJson(res, result.status, result.body)
    return
  }

  if (url.pathname === "/api/roleplay/debrief") {
    if (req.method !== "POST") {
      sendJson(res, 405, { error: "method_not_allowed" })
      return
    }
    if (rateLimited(ip)) {
      sendJson(res, 429, {
        error: "rate_limited",
        message: "Muitas tentativas seguidas. Espere um minuto.",
      })
      return
    }
    if (!requireKey(res)) return

    let payload
    try {
      payload = JSON.parse(await readBody(req, 40_000))
    } catch {
      sendJson(res, 400, { error: "invalid_body" })
      return
    }

    const scenario = getRoleplayScenario(String(payload?.scenarioId ?? ""))
    const transcript = normalizeTranscript(payload?.transcript)
    const focus = normalizeFocus(payload?.focus)
    const sessionId = String(payload?.sessionId ?? "").slice(0, 100)

    if (!scenario || !transcript) {
      sendJson(res, 400, {
        error: "invalid_input",
        message: "Cenário ou histórico inválido.",
      })
      return
    }
    if (countStudentTurns(transcript) !== ROLEPLAY_MAX_TURNS) {
      sendJson(res, 400, {
        error: "invalid_input",
        message: "O debrief exige 6 respostas do aluno.",
      })
      return
    }

    const result = await requestRoleplayDebrief({
      scenario,
      transcript,
      focus,
      sessionId,
    })
    console.log(`POST /api/roleplay/debrief ${result.status}`)
    sendJson(res, result.status, result.body)
    return
  }

  await serveStatic(req, res)
})

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `Porta ${PORT} ocupada. Defina COACH_PORT no .env com outra porta e tente de novo.`,
    )
    process.exit(1)
  }
  throw error
})

server.listen(PORT, HOST, () => {
  const keyState = API_KEY ? "chave configurada" : "SEM chave (configure .env)"
  console.log(`Coach em http://${HOST}:${PORT}/estudo-ingles/ — ${keyState}, modelo ${MODEL}`)
  console.log(`Servindo ${DIST}`)
})
