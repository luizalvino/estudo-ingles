import assert from "node:assert/strict"
import { test } from "node:test"

import { parseFeedback } from "./parse-feedback.mjs"

const valid =
  '{"model_answer":"I wish I had more time.","corrections":[{"original":"I wish I have more time","corrected":"I wish I had more time","why_pt":"wish + past"}],"follow_up":"What would you do with more time?"}'

test("parses a valid JSON response", () => {
  const feedback = parseFeedback(valid)
  assert.equal(feedback.modelAnswer, "I wish I had more time.")
  assert.equal(feedback.corrections.length, 1)
  assert.equal(feedback.corrections[0].why, "wish + past")
  assert.equal(feedback.followUp, "What would you do with more time?")
})

test("parses fenced and surrounded JSON", () => {
  for (const text of [
    "```json\n" + valid + "\n```",
    "Here is the feedback:\n" + valid + "\nHope it helps.",
  ]) {
    const feedback = parseFeedback(text)
    assert.ok(feedback)
    assert.equal(feedback.modelAnswer, "I wish I had more time.")
  }
})

test("tolerates trailing commas and camelCase keys", () => {
  const trailing = parseFeedback(
    '{"model_answer":"Fine.","corrections":[],"follow_up":"Next?",}',
  )
  assert.equal(trailing.followUp, "Next?")

  const camel = parseFeedback(
    '{"modelAnswer":"I was wondering if it would be possible.","corrections":[],"followUp":"Could you ask again?"}',
  )
  assert.equal(camel.modelAnswer, "I was wondering if it would be possible.")
  assert.equal(camel.followUp, "Could you ask again?")
})

test("parses nested feedback and the first of multiple objects", () => {
  const nested = parseFeedback('{"feedback":' + valid + "}")
  assert.equal(nested.modelAnswer, "I wish I had more time.")

  const multiple = parseFeedback(valid + " " + valid)
  assert.equal(multiple.modelAnswer, "I wish I had more time.")
})

test("rejects invalid JSON and plain text", () => {
  assert.equal(parseFeedback('{"model_answer": "broken", "corrections": [}'), null)
  assert.equal(parseFeedback("Your answer is already natural."), null)
  assert.equal(parseFeedback(""), null)
})
