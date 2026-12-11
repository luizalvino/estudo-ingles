import { useEffect, useRef, useState } from "react"

const TRANSCRIBE_URL =
  (import.meta.env?.VITE_TRANSCRIBE_URL as string | undefined) ??
  "/api/transcribe"
const TRANSCRIBE_TIMEOUT_MS = 60_000

const RECORDER_TYPES = [
  "audio/webm;codecs=opus",
  "audio/webm",
  "audio/ogg;codecs=opus",
]

export function anexarTextoDitado(current: string, text: string): string {
  const addition = text.trim()
  if (!addition) return current
  const base = current.trimEnd()
  return base ? `${base} ${addition}` : addition
}

export function mensagemErroMicrofone(error: unknown): string {
  const name =
    error && typeof error === "object" && "name" in error
      ? String((error as { name?: unknown }).name)
      : ""
  if (name === "NotAllowedError" || name === "SecurityError") {
    return "Permissão do microfone negada. Libere o microfone para este site e tente de novo."
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return "Nenhum microfone encontrado."
  }
  if (name === "NotReadableError" || name === "TrackStartError") {
    return "O microfone está em uso por outro aplicativo."
  }
  if (name === "OverconstrainedError") {
    return "O microfone não atende aos requisitos de gravação."
  }
  return "Não foi possível acessar o microfone."
}

function recorderMimeType(): string {
  if (typeof MediaRecorder === "undefined") return ""
  if (typeof MediaRecorder.isTypeSupported !== "function") return ""
  return RECORDER_TYPES.find((type) => MediaRecorder.isTypeSupported(type)) ?? ""
}

function browserSupportsRecording(): boolean {
  return (
    typeof navigator !== "undefined" &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== "undefined"
  )
}

async function requestTranscription(blob: Blob): Promise<string> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TRANSCRIBE_TIMEOUT_MS)
  try {
    const response = await fetch(TRANSCRIBE_URL, {
      method: "POST",
      headers: { "content-type": blob.type || "audio/webm" },
      body: blob,
      signal: controller.signal,
    })
    const data = (await response.json().catch(() => null)) as {
      text?: string
      message?: string
    } | null
    if (!response.ok) {
      throw new Error(
        data?.message ??
          "Não foi possível transcrever o áudio. Tente de novo.",
      )
    }
    const text = String(data?.text ?? "").trim()
    if (!text) {
      throw new Error("Não foi possível entender o áudio. Tente de novo.")
    }
    return text
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("A transcrição demorou demais. Tente de novo.")
    }
    throw error
  } finally {
    clearTimeout(timer)
  }
}

export function useDitado({ onFinal }: { onFinal: (text: string) => void }) {
  const [isSupported] = useState(browserSupportsRecording)
  const [starting, setStarting] = useState(false)
  const [recording, setRecording] = useState(false)
  const [transcribing, setTranscribing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const mountedRef = useRef(true)
  const onFinalRef = useRef(onFinal)
  onFinalRef.current = onFinal

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      const recorder = recorderRef.current
      if (recorder && recorder.state !== "inactive") recorder.stop()
      streamRef.current?.getTracks().forEach((track) => track.stop())
      recorderRef.current = null
      streamRef.current = null
    }
  }, [])

  const stop = () => {
    const recorder = recorderRef.current
    if (recorder && recorder.state !== "inactive") recorder.stop()
  }

  const start = async () => {
    if (!isSupported || starting || recording || transcribing) return
    setStarting(true)
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }
      const mimeType = recorderMimeType()
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream)
      recorderRef.current = recorder
      streamRef.current = stream
      chunksRef.current = []

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data)
      }
      recorder.onstop = async () => {
        const chunks = chunksRef.current
        chunksRef.current = []
        stream.getTracks().forEach((track) => track.stop())
        streamRef.current = null
        recorderRef.current = null
        if (!mountedRef.current) return
        setRecording(false)
        const blob = new Blob(chunks, {
          type: recorder.mimeType || mimeType || "audio/webm",
        })
        if (blob.size === 0) {
          setError("Nenhum áudio foi gravado. Tente de novo.")
          return
        }
        setTranscribing(true)
        try {
          const text = await requestTranscription(blob)
          if (mountedRef.current) onFinalRef.current(text)
        } catch (err) {
          if (mountedRef.current) {
            setError(
              err instanceof Error
                ? err.message
                : "Não foi possível transcrever o áudio. Tente de novo.",
            )
          }
        } finally {
          if (mountedRef.current) setTranscribing(false)
        }
      }
      recorder.start()
      setRecording(true)
    } catch (err) {
      setError(mensagemErroMicrofone(err))
    } finally {
      if (mountedRef.current) setStarting(false)
    }
  }

  const toggle = () => {
    if (recording) stop()
    else void start()
  }

  return {
    supported: isSupported,
    starting,
    recording,
    transcribing,
    error,
    toggle,
    stop,
  }
}
