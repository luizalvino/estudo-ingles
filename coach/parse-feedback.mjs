export function cleanJsonResponse(text) {
  return String(text ?? "")
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim()
}

export function extractBalancedObject(text) {
  const start = text.indexOf("{")
  if (start === -1) return null
  let depth = 0
  let inString = false
  let escaped = false
  for (let index = start; index < text.length; index += 1) {
    const char = text[index]
    if (inString) {
      if (escaped) escaped = false
      else if (char === "\\") escaped = true
      else if (char === '"') inString = false
      continue
    }
    if (char === '"') inString = true
    else if (char === "{") depth += 1
    else if (char === "}") {
      depth -= 1
      if (depth === 0) return text.slice(start, index + 1)
    }
  }
  return null
}

export function parseJsonLoose(candidate) {
  try {
    return JSON.parse(candidate)
  } catch {
    // Alguns modelos deixam vírgula antes de } ou ].
    try {
      return JSON.parse(candidate.replace(/,\s*([}\]])/g, "$1"))
    } catch {
      return null
    }
  }
}

const LEVELS = new Set(["A1", "A2", "B1", "B2", "C1", "C2"])

export function normalizeLevel(value) {
  const level = String(value ?? "").trim().toUpperCase()
  return LEVELS.has(level) ? level : ""
}

function normalizeCorrections(value) {
  if (!Array.isArray(value)) return []
  return value
    .filter((item) => item && typeof item === "object")
    .slice(0, 2)
    .map((item) => ({
      original: String(item.original ?? item.from ?? "").trim(),
      corrected: String(item.corrected ?? item.to ?? "").trim(),
      why: String(item.why_pt ?? item.why ?? item.explanation ?? "").trim(),
    }))
    .filter((item) => item.original && item.corrected)
}

export function looksLikeJson(text) {
  const trimmed = String(text ?? "").trim()
  return trimmed.startsWith("{") || trimmed.startsWith("[")
}

export function parseFeedback(text) {
  const cleaned = cleanJsonResponse(text)
  const candidate = extractBalancedObject(cleaned) ?? cleaned
  const parsed = parseJsonLoose(candidate)
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return null
  }

  const root =
    parsed.feedback && typeof parsed.feedback === "object"
      ? parsed.feedback
      : parsed
  const modelAnswerRaw =
    root.model_answer ?? root.modelAnswer ?? root.answer ?? ""
  const followUpRaw = root.follow_up ?? root.followUp ?? root.followup ?? ""
  const modelAnswer =
    typeof modelAnswerRaw === "string" ? modelAnswerRaw.trim() : ""
  const followUp =
    typeof followUpRaw === "string" ? followUpRaw.trim() : ""
  const corrections = normalizeCorrections(
    root.corrections ?? root.correction ?? [],
  )
  const level = normalizeLevel(
    root.level ?? root.cefr ?? root.cefr_level ?? root.cefrLevel,
  )
  const levelReasonRaw =
    root.level_reason ?? root.levelReason ?? root.level_why ?? root.levelWhy
  const levelReason =
    typeof levelReasonRaw === "string" ? levelReasonRaw.trim() : ""

  if (!modelAnswer && corrections.length === 0) return null
  return { level, levelReason, modelAnswer, corrections, followUp }
}
