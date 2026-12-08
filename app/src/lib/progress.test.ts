import assert from "node:assert/strict"
import { test } from "node:test"

import {
  createProgressStore,
  emptyProgress,
  PROGRESS_STORAGE_KEY,
  type StorageLike,
} from "./progress.ts"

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
