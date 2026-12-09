import assert from "node:assert/strict"
import { test } from "node:test"

import {
  createFocusStore,
  FOCUS_STORAGE_KEY,
  type FocusStorage,
} from "./focus.ts"

function fakeStorage(): FocusStorage & {
  raw: () => string | null
  remove: () => void
} {
  const map = new Map<string, string>()
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value)
    },
    removeItem: (key) => {
      map.delete(key)
    },
    raw: () => map.get(FOCUS_STORAGE_KEY) ?? null,
    remove: () => map.delete(FOCUS_STORAGE_KEY),
  }
}

test("starts without a focus", () => {
  const store = createFocusStore(fakeStorage())
  assert.equal(store.read(), null)
})

test("saves and reads the next focus", () => {
  const store = createFocusStore(fakeStorage())
  const saved = store.save({
    text: "  feche os exemplos com o resultado  ",
    scenarioId: "job-interview",
    scenarioTitle: "Entrevista de emprego",
  })
  assert.ok(saved)
  assert.equal(saved.text, "feche os exemplos com o resultado")
  assert.equal(saved.scenarioId, "job-interview")
  assert.equal(saved.scenarioTitle, "Entrevista de emprego")
  assert.ok(saved.at > 0)

  const restored = store.read()
  assert.equal(restored?.text, "feche os exemplos com o resultado")
  assert.equal(restored?.scenarioId, "job-interview")
})

test("replaces the previous focus", () => {
  const store = createFocusStore(fakeStorage())
  store.save({
    text: "foco antigo",
    scenarioId: "job-interview",
    scenarioTitle: "Entrevista",
  })
  store.save({
    text: "foco novo",
    scenarioId: "team-meeting",
    scenarioTitle: "Reunião",
  })
  const restored = store.read()
  assert.equal(restored?.text, "foco novo")
  assert.equal(restored?.scenarioId, "team-meeting")
})

test("clears the focus", () => {
  const store = createFocusStore(fakeStorage())
  store.save({
    text: "foco",
    scenarioId: "job-interview",
    scenarioTitle: "Entrevista",
  })
  store.clear()
  assert.equal(store.read(), null)
})

test("rejects empty text and invalid records", () => {
  const store = createFocusStore(fakeStorage())
  assert.equal(
    store.save({ text: "   ", scenarioId: "job-interview", scenarioTitle: "X" }),
    null,
  )

  const storage = fakeStorage()
  storage.setItem(
    FOCUS_STORAGE_KEY,
    JSON.stringify({
      version: 1,
      focus: { text: "ok", scenarioId: "", scenarioTitle: "X", at: 1 },
    }),
  )
  assert.equal(createFocusStore(storage).read(), null)

  storage.setItem(
    FOCUS_STORAGE_KEY,
    JSON.stringify({
      version: 2,
      focus: { text: "ok", scenarioId: "s", scenarioTitle: "X", at: 1 },
    }),
  )
  assert.equal(createFocusStore(storage).read(), null)
})

test("truncates long focus text", () => {
  const store = createFocusStore(fakeStorage())
  const saved = store.save({
    text: "a".repeat(800),
    scenarioId: "job-interview",
    scenarioTitle: "Entrevista",
  })
  assert.equal(saved?.text.length, 500)
})

test("works without storage", () => {
  const store = createFocusStore(null)
  assert.equal(store.read(), null)
  assert.equal(
    store.save({
      text: "foco",
      scenarioId: "job-interview",
      scenarioTitle: "Entrevista",
    }),
    null,
  )
  assert.doesNotThrow(() => store.clear())
})

test("survives a storage that throws", () => {
  const throwing: FocusStorage = {
    getItem: () => {
      throw new Error("blocked")
    },
    setItem: () => {
      throw new Error("blocked")
    },
    removeItem: () => {
      throw new Error("blocked")
    },
  }
  const store = createFocusStore(throwing)
  assert.equal(store.read(), null)
  assert.doesNotThrow(() => store.clear())
  assert.equal(
    store.save({
      text: "foco",
      scenarioId: "job-interview",
      scenarioTitle: "Entrevista",
    }),
    null,
  )
})
