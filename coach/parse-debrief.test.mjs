import assert from "node:assert/strict"
import { test } from "node:test"

import { parseDebrief } from "./parse-debrief.mjs"

const valid = JSON.stringify({
  summary: "Você manteve o tom profissional e respondeu bem às perguntas.",
  corrections: [
    {
      original: "I have three years working here",
      corrected: "I have three years of experience here",
      why_pt: "experience combina melhor com anos de trabalho.",
    },
  ],
  rewrites: [
    {
      original: "I am good at leading people and doing projects.",
      c1: "I have a strong track record of leading teams and delivering projects.",
    },
  ],
  next_focus: "Pratique respostas com exemplos concretos e números.",
})

test("parses a complete debrief", () => {
  const debrief = parseDebrief(valid)
  assert.equal(
    debrief.summary,
    "Você manteve o tom profissional e respondeu bem às perguntas.",
  )
  assert.equal(debrief.corrections.length, 1)
  assert.equal(debrief.corrections[0].why, "experience combina melhor com anos de trabalho.")
  assert.equal(debrief.rewrites.length, 1)
  assert.equal(debrief.nextFocus, "Pratique respostas com exemplos concretos e números.")
})

test("parses fenced JSON and surrounding text", () => {
  for (const text of [
    "```json\n" + valid + "\n```",
    "Here is the debrief:\n" + valid + "\nDone.",
  ]) {
    const debrief = parseDebrief(text)
    assert.ok(debrief)
    assert.equal(debrief.corrections.length, 1)
  }
})

test("accepts camelCase and nested debrief", () => {
  const camel = parseDebrief(
    '{"summary":"Bom.","nextFocus":"Fale mais devagar.","corrections":[],"rewrites":[]}',
  )
  assert.equal(camel.nextFocus, "Fale mais devagar.")

  const nested = parseDebrief('{"debrief":' + valid + "}")
  assert.equal(nested.corrections.length, 1)
})

test("caps corrections at three and rewrites at two", () => {
  const corrections = Array.from({ length: 5 }, (_, index) => ({
    original: `original ${index}`,
    corrected: `corrected ${index}`,
    why_pt: `why ${index}`,
  }))
  const rewrites = Array.from({ length: 4 }, (_, index) => ({
    original: `rewrite original ${index}`,
    c1: `rewrite c1 ${index}`,
  }))
  const debrief = parseDebrief(
    JSON.stringify({ summary: "Ok.", corrections, rewrites }),
  )
  assert.equal(debrief.corrections.length, 3)
  assert.equal(debrief.rewrites.length, 2)
})

test("drops incomplete items and normalizes missing fields", () => {
  const debrief = parseDebrief(
    JSON.stringify({
      summary: "Ok.",
      corrections: [{ original: "only original" }, { corrected: "only corrected" }],
      rewrites: [{ original: "only original" }],
    }),
  )
  assert.deepEqual(debrief.corrections, [])
  assert.deepEqual(debrief.rewrites, [])
  assert.equal(debrief.nextFocus, "")
})

test("rejects invalid JSON, plain text, and empty objects", () => {
  assert.equal(parseDebrief('{"summary": "broken", "corrections": [}'), null)
  assert.equal(parseDebrief("Nice session."), null)
  assert.equal(parseDebrief(""), null)
  assert.equal(parseDebrief('{"summary":"","corrections":[],"rewrites":[]}'), null)
})
