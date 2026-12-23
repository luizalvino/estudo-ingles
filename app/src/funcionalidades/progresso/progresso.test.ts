import assert from "node:assert/strict"
import { test } from "node:test"

import {
  createProgressStore,
  emptyProgress,
  exerciseKey,
  PROGRESS_STORAGE_KEY,
  type ExerciseResult,
  type StorageLike,
} from "./progresso.ts"

function fakeStorage(): StorageLike & {
  raw: () => string | null
  remove: () => void
} {
  const map = new Map<string, string>()
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value)
    },
    raw: () => map.get(PROGRESS_STORAGE_KEY) ?? null,
    remove: () => map.delete(PROGRESS_STORAGE_KEY),
  }
}

test("starts empty", () => {
  const store = createProgressStore(fakeStorage())
  assert.deepEqual(store.read(), emptyProgress())
})

test("records visits and the last lesson", () => {
  const store = createProgressStore(fakeStorage())
  store.recordVisit("past-time")
  const state = store.read()
  assert.equal(state.lastLessonId, "past-time")
  assert.equal(state.lessons["past-time"].visited, true)
  assert.equal(state.lessons["past-time"].completed, false)
  assert.equal(store.lastLesson(), "past-time")
})

test("marks and unmarks completion", () => {
  const storage = fakeStorage()
  const store = createProgressStore(storage)
  store.recordVisit("modals")

  store.setCompleted("modals", true)
  assert.equal(store.getLesson("modals")?.completed, true)

  store.setCompleted("modals", false)
  assert.equal(store.getLesson("modals")?.completed, false)
  assert.equal(store.getLesson("modals")?.visited, true)
})

test("records a drill and replaces the previous result", () => {
  const store = createProgressStore(fakeStorage())
  store.recordDrill("modals-pratica", {
    correct: 10,
    incorrect: 4,
    timeout: 2,
    total: 16,
  })
  const first = store.getLesson("modals-pratica")?.lastDrill
  assert.equal(first?.total, 16)
  assert.equal(first?.correct, 10)
  assert.ok(first && first.at > 0)

  store.recordDrill("modals-pratica", {
    correct: 14,
    incorrect: 2,
    timeout: 0,
    total: 16,
  })
  const second = store.getLesson("modals-pratica")?.lastDrill
  assert.equal(second?.correct, 14)
  assert.equal(second?.incorrect, 2)
})

test("persists across store instances", () => {
  const storage = fakeStorage()
  const first = createProgressStore(storage)
  first.recordVisit("unreal-time")
  first.setCompleted("unreal-time", true)

  const second = createProgressStore(storage)
  const state = second.read()
  assert.equal(state.lastLessonId, "unreal-time")
  assert.equal(state.lessons["unreal-time"].completed, true)
})

test("falls back to empty progress on corrupt data", () => {
  const storage = fakeStorage()
  storage.setItem(PROGRESS_STORAGE_KEY, "{not-json")
  const store = createProgressStore(storage)
  assert.deepEqual(store.read(), emptyProgress())

  store.recordVisit("past-time")
  assert.equal(store.getLesson("past-time")?.visited, true)
})

test("drops invalid entries and normalizes completed lessons", () => {
  const storage = fakeStorage()
  storage.setItem(
    PROGRESS_STORAGE_KEY,
    JSON.stringify({
      version: 1,
      lastLessonId: 42,
      lessons: {
        valid: { visited: false, completed: true },
        broken: { visited: "yes", completed: false, lastDrill: { total: -1 } },
        drilling: {
          visited: true,
          completed: false,
          lastDrill: { correct: 1, incorrect: 2, timeout: 3, total: 6, at: 10 },
        },
      },
    }),
  )
  const state = createProgressStore(storage).read()
  assert.equal(state.lastLessonId, null)
  assert.equal(state.lessons.valid.visited, true)
  assert.equal(state.lessons.valid.completed, true)
  assert.equal(state.lessons.broken, undefined)
  assert.equal(state.lessons.drilling.lastDrill?.total, 6)
})

test("keeps working when storage is unavailable", () => {
  const store = createProgressStore(null)
  assert.doesNotThrow(() => store.recordVisit("past-time"))
  assert.deepEqual(store.read(), emptyProgress())

  const throwing: StorageLike = {
    getItem: () => {
      throw new Error("blocked")
    },
    setItem: () => {
      throw new Error("blocked")
    },
  }
  const blocked = createProgressStore(throwing)
  assert.doesNotThrow(() => blocked.recordVisit("modals"))
  assert.deepEqual(blocked.read(), emptyProgress())
})

test("records exercise results with the typed answer", () => {
  const store = createProgressStore(fakeStorage())
  store.recordVisit("second-conditional-pratica")
  store.recordExercise("second-conditional-pratica", "quiz:abc", {
    result: "correct",
    value: "would go",
  })

  const lesson = store.getLesson("second-conditional-pratica")
  const exercise = lesson?.exercises?.["quiz:abc"]
  assert.equal(lesson?.visited, true)
  assert.equal(exercise?.result, "correct")
  assert.equal(exercise?.value, "would go")
  assert.ok(exercise && exercise.at > 0)
})

test("replaces the latest result of the same exercise", () => {
  const store = createProgressStore(fakeStorage())
  store.recordExercise("modals", "quiz:one", {
    result: "incorrect",
    value: "must",
  })
  store.recordExercise("modals", "quiz:one", {
    result: "correct",
    selected: 2,
  })

  const exercise = store.getLesson("modals")?.exercises?.["quiz:one"]
  assert.equal(exercise?.result, "correct")
  assert.equal(exercise?.selected, 2)
  assert.equal(exercise?.value, undefined)
})

test("persists exercise answers across store instances", () => {
  const storage = fakeStorage()
  const first = createProgressStore(storage)
  first.recordExercise("past-time", "quiz:when", {
    result: "timeout",
    value: "went",
  })

  const second = createProgressStore(storage)
  const exercise = second.getLesson("past-time")?.exercises?.["quiz:when"]
  assert.equal(exercise?.result, "timeout")
  assert.equal(exercise?.value, "went")
})

test("records reveal state and restores the open flag", () => {
  const storage = fakeStorage()
  const first = createProgressStore(storage)
  first.recordReveal("second-conditional", "forma-basica:abc", true)

  const opened = createProgressStore(storage).getLesson("second-conditional")
    ?.exercises?.["forma-basica:abc"]
  assert.equal(opened?.revealed, true)
  assert.equal(opened?.open, true)
  assert.equal(opened?.result, undefined)

  first.recordReveal("second-conditional", "forma-basica:abc", false)
  const closed = first.getLesson("second-conditional")?.exercises?.[
    "forma-basica:abc"
  ]
  assert.equal(closed?.revealed, true)
  assert.equal(closed?.open, false)
})

test("a graded answer replaces a previous reveal record", () => {
  const store = createProgressStore(fakeStorage())
  store.recordReveal("modals", "quiz:one", true)
  store.recordExercise("modals", "quiz:one", { result: "correct", selected: 1 })

  const exercise = store.getLesson("modals")?.exercises?.["quiz:one"]
  assert.equal(exercise?.result, "correct")
  assert.equal(exercise?.selected, 1)
  assert.equal(exercise?.revealed, undefined)
  assert.equal(exercise?.open, undefined)
})

test("marks and unmarks section reading checkpoints", () => {
  const storage = fakeStorage()
  const first = createProgressStore(storage)
  first.recordExercise("greetings-farewells", "quiz:one", {
    result: "correct",
    selected: 2,
  })
  first.setSectionRead("greetings-farewells", "saudacoes", true)
  first.setSectionRead("greetings-farewells", "how-are-you", true)

  const stored = createProgressStore(storage).getLesson("greetings-farewells")
  assert.equal(stored?.visited, true)
  assert.equal(stored?.completed, false)
  assert.equal(stored?.exercises?.["quiz:one"]?.result, "correct")
  assert.ok((stored?.readSections?.saudacoes ?? 0) > 0)
  assert.ok((stored?.readSections?.["how-are-you"] ?? 0) > 0)

  first.setSectionRead("greetings-farewells", "saudacoes", false)
  const after = first.getLesson("greetings-farewells")
  assert.equal(after?.readSections?.saudacoes, undefined)
  assert.ok(after?.readSections?.["how-are-you"])
  assert.equal(after?.visited, true)

  first.setSectionRead("greetings-farewells", "how-are-you", false)
  assert.equal(first.getLesson("greetings-farewells")?.readSections, undefined)
})

test("drops invalid reading checkpoints but keeps valid ones", () => {
  const storage = fakeStorage()
  storage.setItem(
    PROGRESS_STORAGE_KEY,
    JSON.stringify({
      version: 1,
      lastLessonId: null,
      lessons: {
        reading: {
          visited: true,
          completed: false,
          readSections: {
            ok: 10,
            zero: 0,
            negative: -1,
            text: "10",
            "": 20,
            ["x".repeat(121)]: 30,
          },
        },
        readOnly: { readSections: { intro: 5 } },
      },
    }),
  )

  const state = createProgressStore(storage).read()
  assert.deepEqual(state.lessons.reading.readSections, { ok: 10, zero: 0 })
  assert.equal(state.lessons.readOnly.visited, false)
  assert.equal(state.lessons.readOnly.readSections?.intro, 5)
})

test("ignores invalid reading checkpoint writes", () => {
  const store = createProgressStore(fakeStorage())
  const before = store.read()
  store.setSectionRead("modals", "", true)
  store.setSectionRead("modals", "x".repeat(121), true)
  assert.deepEqual(store.read(), before)
})

test("drops invalid exercise entries but keeps valid ones", () => {
  const storage = fakeStorage()
  storage.setItem(
    PROGRESS_STORAGE_KEY,
    JSON.stringify({
      version: 1,
      lastLessonId: null,
      lessons: {
        pratica: {
          visited: true,
          completed: false,
          exercises: {
            valid: { result: "correct", selected: 1, at: 10 },
            typed: { result: "incorrect", value: "was", at: 11 },
            revealed: { revealed: true, open: false, at: 12 },
            badResult: { result: "maybe", at: 10 },
            badAt: { result: "correct", at: -1 },
            badDetail: { result: "timeout", value: 7, selected: -2, at: 12 },
            badReveal: { revealed: "yes", at: 13 },
            openOnly: { open: true, at: 14 },
            "": { result: "correct", at: 13 },
          },
        },
        exerciseOnly: {
          exercises: { a: { result: "correct", at: 1 } },
        },
        revealOnly: {
          exercises: { a: { revealed: true, at: 1 } },
        },
      },
    }),
  )

  const state = createProgressStore(storage).read()
  const exercises = state.lessons.pratica.exercises
  assert.equal(exercises?.valid.result, "correct")
  assert.equal(exercises?.typed.value, "was")
  assert.equal(exercises?.revealed.revealed, true)
  assert.equal(exercises?.revealed.open, false)
  assert.equal(exercises?.badResult, undefined)
  assert.equal(exercises?.badAt, undefined)
  assert.equal(exercises?.badReveal, undefined)
  assert.equal(exercises?.openOnly, undefined)
  assert.equal(exercises?.[""], undefined)
  assert.equal(exercises?.badDetail.result, "timeout")
  assert.equal(exercises?.badDetail.value, undefined)
  assert.equal(exercises?.badDetail.selected, undefined)
  assert.equal(state.lessons.exerciseOnly.visited, false)
  assert.equal(state.lessons.exerciseOnly.exercises?.a.result, "correct")
  assert.equal(state.lessons.revealOnly.exercises?.a.revealed, true)
})

test("ignores invalid exercise writes", () => {
  const store = createProgressStore(fakeStorage())
  const before = store.read()
  store.recordExercise("modals", "", { result: "correct" })
  store.recordExercise("modals", "quiz:one", {
    result: "nope" as ExerciseResult,
  })
  assert.deepEqual(store.read(), before)
})

test("builds stable exercise keys scoped by section", () => {
  assert.equal(
    exerciseKey("quiz", "  Choose   the option "),
    exerciseKey("quiz", "Choose the option"),
  )
  assert.notEqual(
    exerciseKey("quiz", "Choose the option"),
    exerciseKey("aquecimento", "Choose the option"),
  )
  assert.notEqual(
    exerciseKey("quiz", "First prompt"),
    exerciseKey("quiz", "Second prompt"),
  )
})
