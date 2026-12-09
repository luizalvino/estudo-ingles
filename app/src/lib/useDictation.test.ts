import assert from "node:assert/strict"
import { test } from "node:test"

import { appendDictationText, mediaErrorMessage } from "./useDictation.ts"

test("appends dictation text to an empty field", () => {
  assert.equal(appendDictationText("", "  hello there  "), "hello there")
})

test("appends dictation text after existing content", () => {
  assert.equal(
    appendDictationText("I think", "we should go"),
    "I think we should go",
  )
  assert.equal(
    appendDictationText("I think   ", "we should go"),
    "I think we should go",
  )
})

test("keeps the current text when the transcription is empty", () => {
  assert.equal(appendDictationText("Already typed", "   "), "Already typed")
})

test("maps microphone permission errors", () => {
  assert.match(mediaErrorMessage({ name: "NotAllowedError" }), /Permissão/)
  assert.match(mediaErrorMessage({ name: "SecurityError" }), /Permissão/)
})

test("maps missing and busy microphone errors", () => {
  assert.match(mediaErrorMessage({ name: "NotFoundError" }), /Nenhum microfone/)
  assert.match(mediaErrorMessage({ name: "NotReadableError" }), /em uso/)
  assert.match(mediaErrorMessage({ name: "OverconstrainedError" }), /requisitos/)
})

test("falls back to a generic microphone error", () => {
  assert.match(mediaErrorMessage(new Error("boom")), /Não foi possível acessar/)
  assert.match(mediaErrorMessage(null), /Não foi possível acessar/)
})
