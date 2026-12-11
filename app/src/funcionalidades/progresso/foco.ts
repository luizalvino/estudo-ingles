export interface StudyFocus {
  text: string
  scenarioId: string
  scenarioTitle: string
  at: number
}

export interface FocusStorage {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

export const FOCUS_STORAGE_KEY = "estudo-ingles:focus:v1"
const PRACTICE_STORAGE_KEY = "estudo-ingles:focus-practice:v1"
const VERSION = 1
const MAX_TEXT = 500
const MAX_SCENARIO_ID = 100
const MAX_SCENARIO_TITLE = 200

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : ""
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
}

function sanitizeFocus(value: unknown): StudyFocus | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null
  const item = value as Record<string, unknown>
  const focusText = text(item.text, MAX_TEXT)
  const scenarioId = text(item.scenarioId, MAX_SCENARIO_ID)
  const scenarioTitle =
    text(item.scenarioTitle, MAX_SCENARIO_TITLE) || scenarioId
  if (!focusText || !scenarioId || !scenarioTitle || !isCount(item.at)) {
    return null
  }
  return {
    text: focusText,
    scenarioId,
    scenarioTitle,
    at: item.at,
  }
}

function parseFocus(raw: string | null): StudyFocus | null {
  if (!raw) return null
  try {
    const value = JSON.parse(raw) as unknown
    if (!value || typeof value !== "object") return null
    const item = value as Record<string, unknown>
    if (item.version !== VERSION) return null
    return sanitizeFocus(item.focus)
  } catch {
    return null
  }
}

export function createFocusStore(storage: FocusStorage | null) {
  const read = (): StudyFocus | null => {
    try {
      return parseFocus(storage?.getItem(FOCUS_STORAGE_KEY) ?? null)
    } catch {
      return null
    }
  }

  const save = (input: {
    text: string
    scenarioId: string
    scenarioTitle: string
  }): StudyFocus | null => {
    const focus = sanitizeFocus({ ...input, at: Date.now() })
    if (!focus || !storage) return null
    try {
      storage.setItem(
        FOCUS_STORAGE_KEY,
        JSON.stringify({ version: VERSION, focus }),
      )
      return focus
    } catch {
      return null
    }
  }

  const clear = () => {
    try {
      storage?.removeItem(FOCUS_STORAGE_KEY)
    } catch {
      // Storage indisponível: o foco simplesmente não pode ser removido.
    }
  }

  return { read, save, clear }
}

export type FocusStore = ReturnType<typeof createFocusStore>

export function createBrowserFocusStore(): FocusStore {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return createFocusStore(null)
    }
    return createFocusStore(window.localStorage)
  } catch {
    return createFocusStore(null)
  }
}

export const focus = createBrowserFocusStore()

export function markFocusPractice(scenarioId: string) {
  try {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(PRACTICE_STORAGE_KEY, scenarioId)
    }
  } catch {
    // Sem sessionStorage: a sessão abre sem foco.
  }
}

export function consumeFocusPractice(scenarioId: string): boolean {
  try {
    if (typeof window === "undefined") return false
    const stored = window.sessionStorage.getItem(PRACTICE_STORAGE_KEY)
    if (stored === null) return false
    window.sessionStorage.removeItem(PRACTICE_STORAGE_KEY)
    return stored === scenarioId
  } catch {
    return false
  }
}
