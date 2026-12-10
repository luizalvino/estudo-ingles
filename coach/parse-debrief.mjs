import {
  cleanJsonResponse,
  extractBalancedObject,
  normalizeLevel,
  parseJsonLoose,
} from "./parse-feedback.mjs"

function text(value) {
  return typeof value === "string" ? value.trim() : ""
}

function normalizeCorrections(value) {
  if (!Array.isArray(value)) return []
  return value
    .filter((item) => item && typeof item === "object")
    .slice(0, 3)
    .map((item) => ({
      original: text(item.original ?? item.from),
      corrected: text(item.corrected ?? item.to),
      why: text(item.why_pt ?? item.why ?? item.explanation),
    }))
    .filter((item) => item.original && item.corrected)
}

function normalizeRewrites(value) {
  if (!Array.isArray(value)) return []
  return value
    .filter((item) => item && typeof item === "object")
    .slice(0, 2)
    .map((item) => ({
      original: text(item.original ?? item.from),
      c1: text(item.c1 ?? item.corrected ?? item.improved ?? item.to),
    }))
    .filter((item) => item.original && item.c1)
}

export function parseDebrief(modelText) {
  const cleaned = cleanJsonResponse(modelText)
  const candidate = extractBalancedObject(cleaned) ?? cleaned
  const parsed = parseJsonLoose(candidate)
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return null
  }

  const root =
    parsed.debrief && typeof parsed.debrief === "object"
      ? parsed.debrief
      : parsed
  const summary = text(
    root.summary ?? root.overall_impression ?? root.overallImpression,
  )
  const nextFocus = text(root.next_focus ?? root.nextFocus ?? root.focus)
  const corrections = normalizeCorrections(
    root.corrections ?? root.correction ?? [],
  )
  const rewrites = normalizeRewrites(root.rewrites ?? root.rewrite ?? [])
  const level = normalizeLevel(
    root.level ?? root.cefr ?? root.cefr_level ?? root.cefrLevel,
  )
  const levelReasonRaw =
    root.level_reason ?? root.levelReason ?? root.level_why ?? root.levelWhy
  const levelReason =
    typeof levelReasonRaw === "string" ? levelReasonRaw.trim() : ""

  if (!summary && !nextFocus && corrections.length === 0 && rewrites.length === 0) {
    return null
  }
  return { level, levelReason, summary, corrections, rewrites, nextFocus }
}
