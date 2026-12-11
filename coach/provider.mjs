import { API_BASE, API_KEY, MODEL } from "./config.mjs"

export async function callProvider({ messages, temperature, maxTokens, sessionId }) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 30_000)
  try {
    const response = await fetch(`${API_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${API_KEY}`,
        "content-type": "application/json",
        "x-opencode-session": sessionId || crypto.randomUUID(),
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        temperature,
        max_tokens: maxTokens,
      }),
      signal: controller.signal,
    })
    const raw = await response.text()
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        return {
          status: 502,
          body: {
            error: "invalid_key",
            message: "A chave do OpenCode Go foi recusada. Confira OPENCODE_API_KEY.",
          },
        }
      }
      if (response.status === 429) {
        return {
          status: 429,
          body: {
            error: "rate_limited",
            message: "Limite de uso do OpenCode Go atingido. Tente de novo em alguns minutos.",
          },
        }
      }
      return {
        status: 502,
        body: {
          error: "provider_error",
          message: `O provedor respondeu ${response.status}. Tente de novo.`,
        },
      }
    }

    let content = ""
    try {
      const data = JSON.parse(raw)
      const message = data?.choices?.[0]?.message?.content
      content = Array.isArray(message)
        ? message.map((part) => part?.text ?? part?.content ?? "").join("")
        : String(message ?? "")
    } catch {
      content = raw
    }
    return { ok: true, content }
  } catch (error) {
    const aborted = error?.name === "AbortError"
    return {
      status: 504,
      body: {
        error: aborted ? "timeout" : "network_error",
        message: aborted
          ? "O coach demorou demais para responder. Tente de novo."
          : "Não foi possível falar com o provedor. Verifique sua conexão.",
      },
    }
  } finally {
    clearTimeout(timer)
  }
}

