import { coachSessionId, type CoachLevel } from "@/funcionalidades/coach/cliente"

export interface RoleplayScenario {
  id: string
  title: string
  description: string
  goal: string
  persona: string
  openingLine: string
}

export interface RoleplayTurn {
  role: "coach" | "student"
  content: string
}

export interface RoleplayCorrection {
  original: string
  corrected: string
  why: string
}

export interface RoleplayRewrite {
  original: string
  c1: string
}

export interface RoleplayDebrief {
  level?: CoachLevel
  levelReason?: string
  summary: string
  corrections: RoleplayCorrection[]
  rewrites: RoleplayRewrite[]
  nextFocus: string
}

const SCENARIOS_TIMEOUT_MS = 5_000
const TURN_TIMEOUT_MS = 35_000
const DEBRIEF_TIMEOUT_MS = 35_000

let startedScenarioId: string | null = null

export function markRoleplayStart(id: string) {
  startedScenarioId = id
}

export function isRoleplayStarted(id: string): boolean {
  return startedScenarioId === id
}

function unavailableError(): Error {
  return new Error(
    "O role-play está disponível apenas com o coach local. Rode make coach para usar.",
  )
}

export async function fetchRoleplayScenarios(): Promise<RoleplayScenario[]> {
  if (import.meta.env.VITE_COACH !== "1") throw unavailableError()

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), SCENARIOS_TIMEOUT_MS)
  try {
    const response = await fetch("/api/roleplay/scenarios", {
      signal: controller.signal,
    })
    if (!response.ok) {
      throw new Error("Não foi possível carregar os cenários do role-play.")
    }
    const data = (await response.json().catch(() => null)) as {
      scenarios?: RoleplayScenario[]
    } | null
    if (!Array.isArray(data?.scenarios)) {
      throw new Error("Os cenários vieram em um formato inesperado.")
    }
    return data.scenarios
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("O servidor local demorou demais para responder.")
    }
    throw error
  } finally {
    clearTimeout(timer)
  }
}

async function postRoleplay<T>(
  path: string,
  body: Record<string, unknown>,
  timeoutMs: number,
): Promise<T> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...body, sessionId: coachSessionId() }),
      signal: controller.signal,
    })
    const data = await response.json().catch(() => null)
    if (!response.ok) {
      throw new Error(
        data?.message ?? "O role-play não conseguiu responder agora. Tente de novo.",
      )
    }
    return data as T
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("O coach demorou demais para responder. Tente de novo.")
    }
    throw error
  } finally {
    clearTimeout(timer)
  }
}

export async function requestRoleplayTurn(input: {
  scenarioId: string
  transcript: RoleplayTurn[]
  message: string
  focus?: string
}): Promise<string> {
  const data = await postRoleplay<{ reply?: string }>(
    "/api/roleplay/turn",
    input,
    TURN_TIMEOUT_MS,
  )
  const reply = String(data?.reply ?? "").trim()
  if (!reply) {
    throw new Error("O coach não retornou uma fala. Tente enviar de novo.")
  }
  return reply
}

export async function requestRoleplayDebrief(input: {
  scenarioId: string
  transcript: RoleplayTurn[]
  focus?: string
}): Promise<RoleplayDebrief> {
  const data = await postRoleplay<{ debrief?: RoleplayDebrief }>(
    "/api/roleplay/debrief",
    input,
    DEBRIEF_TIMEOUT_MS,
  )
  if (!data?.debrief) {
    throw new Error("O debrief veio em um formato inesperado. Tente de novo.")
  }
  return data.debrief
}
