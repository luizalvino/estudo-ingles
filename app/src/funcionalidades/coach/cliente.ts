export interface CoachCorrection {
  original: string
  corrected: string
  why: string
}

export type CoachLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2"

export interface CoachFeedback {
  level?: CoachLevel
  levelReason?: string
  modelAnswer: string
  corrections: CoachCorrection[]
  followUp: string
}

export interface CoachHealth {
  ok: boolean
  hasKey: boolean
  model: string
  lessons: string[]
  roleplay?: boolean
  dictation?: boolean
}

const HEALTH_TIMEOUT_MS = 1500
const REQUEST_TIMEOUT_MS = 35_000

export function coachSessionId(): string {
  const key = "coach-session-id"
  try {
    const existing = sessionStorage.getItem(key)
    if (existing) return existing
    const id =
      typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `coach-${Date.now()}-${Math.random().toString(16).slice(2)}`
    sessionStorage.setItem(key, id)
    return id
  } catch {
    return `coach-${Date.now()}`
  }
}

export async function checkCoach(): Promise<CoachHealth | null> {
  if (import.meta.env.VITE_COACH !== "1") return null
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS)
  try {
    const response = await fetch("/api/health", { signal: controller.signal })
    if (!response.ok) return null
    return (await response.json()) as CoachHealth
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export async function requestCoach(input: {
  lessonId: string
  prompt: string
  answer: string
}): Promise<CoachFeedback> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    const response = await fetch("/api/coach", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...input, sessionId: coachSessionId() }),
      signal: controller.signal,
    })
    const data = await response.json().catch(() => null)
    if (!response.ok) {
      throw new Error(
        data?.message ?? "O coach não conseguiu responder agora. Tente de novo.",
      )
    }
    return data.feedback as CoachFeedback
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("O coach demorou demais para responder. Tente de novo.")
    }
    throw error
  } finally {
    clearTimeout(timer)
  }
}
