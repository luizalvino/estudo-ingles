import { resolve } from "node:path"

// Carrega .env local, se existir (Node 20.12+).
try {
  process.loadEnvFile(resolve(".env"))
} catch {
  // sem .env: o health ainda sobe, mas /api/coach responde missing_key
}

export const HOST = "127.0.0.1"
export const PORT = Number(process.env.COACH_PORT ?? 8790)
export const DIST = resolve("app/dist")
export const API_BASE = (process.env.OPENCODE_API_BASE ??
  "https://opencode.ai/inference/go/openai/v1").replace(/\/+$/, "")
export const MODEL = process.env.OPENCODE_MODEL ?? "deepseek-v4.1-flash"
export const API_KEY = process.env.OPENCODE_API_KEY

export const LESSON_TARGETS = {
  "unreal-time-pratica":
    "wish/if only (present and past), it's time, would rather/sooner, as if/as though",
  "modals-pratica":
    "ability, permission, advice/criticism, obligation, degrees of certainty",
  "greetings-farewells-pratica":
    "greetings and farewells by register and time of day, natural replies to how are you, graceful closings and email openings",
  "speaking-functions-pratica":
    "hedging, polite disagreement, buying time, reformulation, discourse markers",
}
