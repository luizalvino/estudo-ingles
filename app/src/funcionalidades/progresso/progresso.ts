export interface DrillSummary {
  correct: number
  incorrect: number
  timeout: number
  total: number
}

export interface DrillResult extends DrillSummary {
  at: number
}

export type ExerciseResult = "correct" | "incorrect" | "timeout"

export interface ExerciseAttempt {
  result: ExerciseResult
  value?: string
  selected?: number
}

export type ExerciseAttemptDetail = Omit<ExerciseAttempt, "result">

export interface ExerciseProgress {
  result?: ExerciseResult
  value?: string
  selected?: number
  revealed?: boolean
  open?: boolean
  at: number
}

export interface LessonProgress {
  visited: boolean
  completed: boolean
  lastDrill?: DrillResult
  exercises?: Record<string, ExerciseProgress>
  /** Seções marcadas como lidas: id da seção → timestamp da marcação. */
  readSections?: Record<string, number>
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
const MAX_EXERCISE_KEY_LENGTH = 200
const MAX_EXERCISE_VALUE_LENGTH = 500
const MAX_SECTION_ID_LENGTH = 120

export function emptyProgress(): ProgressState {
  return { version: VERSION, lastLessonId: null, lessons: {} }
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
}

function isExerciseResult(value: unknown): value is ExerciseResult {
  return value === "correct" || value === "incorrect" || value === "timeout"
}

function sanitizeExercise(value: unknown): ExerciseProgress | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null
  const item = value as Record<string, unknown>
  if (!isCount(item.at)) return null
  const result = isExerciseResult(item.result) ? item.result : undefined
  const revealed = item.revealed === true
  if (!result && !revealed) return null
  return {
    ...(result ? { result } : {}),
    ...(typeof item.value === "string"
      ? { value: item.value.slice(0, MAX_EXERCISE_VALUE_LENGTH) }
      : {}),
    ...(Number.isInteger(item.selected) && (item.selected as number) >= 0
      ? { selected: item.selected as number }
      : {}),
    ...(revealed ? { revealed: true } : {}),
    ...(typeof item.open === "boolean" ? { open: item.open } : {}),
    at: item.at,
  }
}

function sanitizeExercises(
  value: unknown,
): Record<string, ExerciseProgress> | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return undefined
  }
  const exercises: Record<string, ExerciseProgress> = {}
  for (const [key, entry] of Object.entries(value)) {
    if (!key || key.length > MAX_EXERCISE_KEY_LENGTH) continue
    const exercise = sanitizeExercise(entry)
    if (exercise) exercises[key] = exercise
  }
  return Object.keys(exercises).length > 0 ? exercises : undefined
}

function sanitizeReadSections(
  value: unknown,
): Record<string, number> | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return undefined
  }
  const readSections: Record<string, number> = {}
  for (const [id, at] of Object.entries(value)) {
    if (!id || id.length > MAX_SECTION_ID_LENGTH || !isCount(at)) continue
    readSections[id] = at
  }
  return Object.keys(readSections).length > 0 ? readSections : undefined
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
  const exercises = sanitizeExercises(item.exercises)
  const readSections = sanitizeReadSections(item.readSections)
  if (!visited && !completed && !lastDrill && !exercises && !readSections) {
    return null
  }
  return {
    visited,
    completed,
    ...(lastDrill ? { lastDrill } : {}),
    ...(exercises ? { exercises } : {}),
    ...(readSections ? { readSections } : {}),
  }
}

function hashText(text: string): string {
  let hash = 0x811c9dc5
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(36)
}

export function exerciseKey(sectionId: string, prompt: string): string {
  return `${sectionId}:${hashText(prompt.trim().replace(/\s+/g, " "))}`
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

  const recordExercise = (
    id: string,
    key: string,
    attempt: ExerciseAttempt,
  ): ProgressState => {
    if (
      !key ||
      key.length > MAX_EXERCISE_KEY_LENGTH ||
      !isExerciseResult(attempt.result)
    ) {
      return read()
    }
    const state = read()
    const previous = state.lessons[id] ?? { visited: false, completed: false }
    state.lessons[id] = {
      ...previous,
      visited: true,
      exercises: {
        ...previous.exercises,
        [key]: {
          result: attempt.result,
          ...(typeof attempt.value === "string"
            ? { value: attempt.value.slice(0, MAX_EXERCISE_VALUE_LENGTH) }
            : {}),
          ...(typeof attempt.selected === "number" &&
          Number.isInteger(attempt.selected) &&
          attempt.selected >= 0
            ? { selected: attempt.selected }
            : {}),
          at: Date.now(),
        },
      },
    }
    write(state)
    return state
  }

  const recordReveal = (
    id: string,
    key: string,
    open: boolean,
  ): ProgressState => {
    if (!key || key.length > MAX_EXERCISE_KEY_LENGTH) return read()
    const state = read()
    const previous = state.lessons[id] ?? { visited: false, completed: false }
    state.lessons[id] = {
      ...previous,
      visited: true,
      exercises: {
        ...previous.exercises,
        [key]: { revealed: true, open, at: Date.now() },
      },
    }
    write(state)
    return state
  }

  const setSectionRead = (
    id: string,
    sectionId: string,
    marked: boolean,
  ): ProgressState => {
    if (!sectionId || sectionId.length > MAX_SECTION_ID_LENGTH) return read()
    const state = read()
    const previous = state.lessons[id] ?? { visited: false, completed: false }
    const next = { ...(previous.readSections ?? {}) }
    if (marked) {
      next[sectionId] = Date.now()
    } else {
      delete next[sectionId]
    }
    const updated: LessonProgress = { ...previous, visited: true }
    if (Object.keys(next).length > 0) {
      updated.readSections = next
    } else {
      delete updated.readSections
    }
    state.lessons[id] = updated
    write(state)
    return state
  }

  const lastLesson = (): string | null => read().lastLessonId
  const getLesson = (id: string): LessonProgress | null =>
    read().lessons[id] ?? null

  return {
    read,
    recordVisit,
    setCompleted,
    setSectionRead,
    recordDrill,
    recordExercise,
    recordReveal,
    lastLesson,
    getLesson,
  }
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
