import assert from "node:assert/strict"
import { test } from "node:test"

import { lessons } from "./catalogo-aulas.ts"
import { studyTracks, studyUnits, trackedLessonIds } from "./trilhas.ts"

test("has three tracks and seven theory-practice units", () => {
  assert.equal(studyTracks.length, 3)
  assert.equal(studyUnits.length, 7)
  assert.deepEqual(
    studyTracks.map((track) => track.id),
    ["base", "c1", "conversa"],
  )
})

test("every unit is complete and unique", () => {
  const unitIds = new Set<string>()
  const lessonIds = new Set<string>()
  for (const unit of studyUnits) {
    for (const field of ["id", "title", "description", "theoryId", "practiceId"] as const) {
      assert.ok(unit[field].trim().length > 0, `${unit.id} sem ${field}`)
    }
    assert.ok(!unitIds.has(unit.id), `unidade duplicada ${unit.id}`)
    unitIds.add(unit.id)
    assert.notEqual(unit.theoryId, unit.practiceId)
    for (const lessonId of [unit.theoryId, unit.practiceId]) {
      assert.ok(!lessonIds.has(lessonId), `aula duplicada ${lessonId}`)
      lessonIds.add(lessonId)
    }
  }
  assert.equal(unitIds.size, 7)
  assert.equal(lessonIds.size, 14)
})

test("all referenced lessons exist in the registry", () => {
  const registered = new Set(lessons.map((lesson) => lesson.id))
  for (const id of trackedLessonIds) {
    assert.ok(registered.has(id), `aula inexistente ${id}`)
  }
  assert.equal(trackedLessonIds.length, lessons.length)
})

test("role-play belongs to the conversation track", () => {
  const withRoleplay = studyTracks.filter((track) => track.roleplay)
  assert.equal(withRoleplay.length, 1)
  assert.equal(withRoleplay[0].id, "conversa")
  assert.ok(
    withRoleplay[0].units.some((unit) => unit.id === "speaking-functions"),
  )
  assert.ok(
    withRoleplay[0].units.some((unit) => unit.id === "greetings-farewells"),
  )
})

test("each track has a distinct accent and icon", () => {
  const accents = new Set(studyTracks.map((track) => track.accent))
  assert.equal(accents.size, studyTracks.length)
  for (const track of studyTracks) {
    assert.ok(["sky", "amber", "emerald"].includes(track.accent))
    assert.ok(["layers", "target", "mic"].includes(track.icon))
  }
})
