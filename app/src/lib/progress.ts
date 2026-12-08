export interface DrillSummary {
  correct: number
  incorrect: number
  timeout: number
  total: number
}

export interface DrillResult extends DrillSummary {
  at: number
}

export interface LessonProgress {
  visited: boolean
  completed: boolean
  lastDrill?: DrillResult
}

export interface ProgressState {
  version: 1
  lastLessonId: string | null
  lessons: Record<string, LessonProgress>
}

export interface StorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

export const PROGRESS_STORAGE_KEY = "estudo-ingles:progress:v1"

const VERSION = 1

export function emptyProgress(): ProgressState {
  return { version: VERSION, lastLessonId: null, lessons: {} }
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
}

function sanitizeDrill(value: unknown): DrillResult | undefined {
  if (!value || typeof value !== "object") return undefined
  const item = value as Record<string, unknown>
  if (
    !isCount(item.correct) ||
    !isCount(item.incorrect) ||
    !isCount(item.timeout) ||
    !isCount(item.total) ||
    !isCount(item.at) ||
    item.total <= 0
  ) {
    return undefined
  }
  return {
    correct: item.correct,
    incorrect: item.incorrect,
    timeout: item.timeout,
    total: item.total,
    at: item.at,
  }
}

function sanitizeLesson(value: unknown): LessonProgress | null {
  if (!value || typeof value !== "object") return null
  const item = value as Record<string, unknown>
  if (item.visited !== undefined && typeof item.visited !== "boolean") {
    return null
  }
  if (item.completed !== undefined && typeof item.completed !== "boolean") {
    return null
  }
  const completed = item.completed === true
  const visited = item.visited === true || completed
  const lastDrill = sanitizeDrill(item.lastDrill)
  if (!visited && !completed && !lastDrill) return null
  return {
    visited,
    completed,
    ...(lastDrill ? { lastDrill } : {}),
  }
}

function parseProgress(raw: string | null): ProgressState {
  if (!raw) return emptyProgress()
  try {
    const value = JSON.parse(raw) as unknown
    if (!value || typeof value !== "object") return emptyProgress()
    const item = value as Record<string, unknown>
    if (item.version !== VERSION) return emptyProgress()

    const lessons: Record<string, LessonProgress> = {}
    if (item.lessons && typeof item.lessons === "object" && !Array.isArray(item.lessons)) {
      for (const [id, entry] of Object.entries(item.lessons)) {
        const lesson = sanitizeLesson(entry)
        if (lesson) lessons[id] = lesson
      }
    }

    return {
      version: VERSION,
      lastLessonId:
        typeof item.lastLessonId === "string" ? item.lastLessonId : null,
      lessons,
    }
  } catch {
    return emptyProgress()
  }
}

function safeCount(value: number): number {
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0
}

export function createProgressStore(storage: StorageLike | null) {
  const read = (): ProgressState => {
    try {
      return parseProgress(storage?.getItem(PROGRESS_STORAGE_KEY) ?? null)
    } catch {
      return emptyProgress()
    }
  }

  const write = (state: ProgressState) => {
    try {
      storage?.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Storage indisponível (modo privado, quota): segue sem progresso.
    }
  }

  const recordVisit = (id: string): ProgressState => {
    const state = read()
    const previous = state.lessons[id] ?? { visited: false, completed: false }
    state.lessons[id] = { ...previous, visited: true }
    state.lastLessonId = id
    write(state)
    return state
  }

  const setCompleted = (id: string, completed: boolean): ProgressState => {
    const state = read()
    const previous = state.lessons[id] ?? { visited: false, completed: false }
    state.lessons[id] = { ...previous, visited: true, completed }
    write(state)
    return state
  }

  const recordDrill = (id: string, summary: DrillSummary): ProgressState => {
    const state = read()
    const previous = state.lessons[id] ?? { visited: false, completed: false }
    state.lessons[id] = {
      ...previous,
      visited: true,
      lastDrill: {
        correct: safeCount(summary.correct),
        incorrect: safeCount(summary.incorrect),
        timeout: safeCount(summary.timeout),
        total: safeCount(summary.total),
        at: Date.now(),
      },
    }
    write(state)
    return state
  }

  const lastLesson = (): string | null => read().lastLessonId
  const getLesson = (id: string): LessonProgress | null =>
    read().lessons[id] ?? null

  return { read, recordVisit, setCompleted, recordDrill, lastLesson, getLesson }
}

export type ProgressStore = ReturnType<typeof createProgressStore>

export function createBrowserProgressStore(): ProgressStore {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return createProgressStore(null)
    }
    return createProgressStore(window.localStorage)
  } catch {
    return createProgressStore(null)
  }
}

export const progress = createBrowserProgressStore()
