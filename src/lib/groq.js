// Thin client for the Groq API (OpenAI-compatible chat completions).
//
// Front-end only: calls go to the same-origin path "/groq/..." which the Vite
// dev server proxies to https://api.groq.com (see vite.config.js). The proxy
// injects the Authorization header from GROQ_API_KEY, so the secret key never
// ships in the browser bundle and there are no CORS issues.

const GROQ_BASE = "/groq/openai/v1";

/**
 * Send a chat completion request to Groq.
 * @param {Object} opts
 * @param {string} opts.system   System prompt.
 * @param {string} opts.user     User prompt.
 * @param {string} [opts.model]  Model id (default "llama-3.3-70b-versatile").
 * @param {number} [opts.temperature]
 * @param {number} [opts.maxTokens]
 * @param {AbortSignal} [opts.signal]
 * @returns {Promise<string>} The assistant message content.
 */
export async function groqChat({
  system,
  user,
  model = "llama-3.3-70b-versatile",
  temperature = 0.7,
  maxTokens = 8000,
  signal,
} = {}) {
  const res = await fetch(`${GROQ_BASE}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal,
    body: JSON.stringify({
      model,
      temperature,
      max_tokens: maxTokens,
      messages: [
        ...(system ? [{ role: "system", content: system }] : []),
        { role: "user", content: user },
      ],
    }),
  });

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error(`Groq devolvió una respuesta no válida (HTTP ${res.status}).`);
  }

  if (!res.ok) {
    const msg = data?.error?.message || data?.error || data?.message || `HTTP ${res.status}`;
    throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
  }

  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error("Groq no devolvió contenido.");
  return content;
}

/**
 * Strip markdown code fences and surrounding prose so we get a clean HTML doc.
 * @param {string} text
 * @returns {string}
 */
export function extractHtml(text) {
  if (!text) return "";
  let out = text.trim();

  // Prefer a fenced ```html ... ``` block if present.
  const fence = out.match(/```(?:html)?\s*([\s\S]*?)```/i);
  if (fence) out = fence[1].trim();

  // If the model added prose before the doctype, drop it.
  const docIdx = out.search(/<!doctype html|<html[\s>]/i);
  if (docIdx > 0) out = out.slice(docIdx);

  return out.trim();
}
