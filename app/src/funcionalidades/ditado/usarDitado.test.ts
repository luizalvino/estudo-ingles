import assert from "node:assert/strict"
import { test } from "node:test"

import { anexarTextoDitado, mensagemErroMicrofone } from "./usarDitado.ts"

test("appends dictation text to an empty field", () => {
  assert.equal(anexarTextoDitado("", "  hello there  "), "hello there")
})

test("appends dictation text after existing content", () => {
  assert.equal(
    anexarTextoDitado("I think", "we should go"),
    "I think we should go",
  )
  assert.equal(
    anexarTextoDitado("I think   ", "we should go"),
    "I think we should go",
  )
})

test("keeps the current text when the transcription is empty", () => {
  assert.equal(anexarTextoDitado("Already typed", "   "), "Already typed")
})

test("maps microphone permission errors", () => {
  assert.match(mensagemErroMicrofone({ name: "NotAllowedError" }), /Permissão/)
  assert.match(mensagemErroMicrofone({ name: "SecurityError" }), /Permissão/)
})

test("maps missing and busy microphone errors", () => {
  assert.match(mensagemErroMicrofone({ name: "NotFoundError" }), /Nenhum microfone/)
  assert.match(mensagemErroMicrofone({ name: "NotReadableError" }), /em uso/)
  assert.match(mensagemErroMicrofone({ name: "OverconstrainedError" }), /requisitos/)
})

test("falls back to a generic microphone error", () => {
  assert.match(mensagemErroMicrofone(new Error("boom")), /Não foi possível acessar/)
  assert.match(mensagemErroMicrofone(null), /Não foi possível acessar/)
})
