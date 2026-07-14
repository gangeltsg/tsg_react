// Client for the Anthropic (Claude) Messages API, using the official SDK.
//
// This runs in the browser, so the SDK is pointed at the same-origin Vite proxy
// ("/claude"), which injects the real x-api-key server-side (see vite.config.js).
// The apiKey below is only a placeholder the proxy overrides — no real secret
// reaches the browser bundle. `dangerouslyAllowBrowser` is required to let the
// SDK run client-side; it's safe here precisely because the key is proxied.

import Anthropic from "@anthropic-ai/sdk";

// Re-export so PageBuilderPage can pull both helpers from a single module.
export { extractHtml } from "./groq";

const client = new Anthropic({
  apiKey: "proxied-by-vite-dev-server",
  baseURL: `${window.location.origin}/claude`,
  dangerouslyAllowBrowser: true,
});

/**
 * Send a chat completion request to Claude.
 * @param {Object} opts
 * @param {string} opts.system   System prompt (top-level, not a message).
 * @param {string} opts.user     User prompt.
 * @param {string} [opts.model]  Model id (default "claude-opus-4-8").
 * @param {number} [opts.maxTokens]
 * @param {AbortSignal} [opts.signal]
 * @returns {Promise<string>} The assistant message text.
 */
export async function claudeChat({
  system,
  user,
  model = "claude-opus-4-8",
  maxTokens = 16000,
  signal,
} = {}) {
  const message = await client.messages.create(
    {
      model,
      max_tokens: maxTokens,
      // Adaptive thinking improves design/SEO quality on complex generations.
      thinking: { type: "adaptive" },
      ...(system ? { system } : {}),
      messages: [{ role: "user", content: user }],
    },
    { signal },
  );

  // Concatenate every text block (thinking blocks have type "thinking" and are skipped).
  const text = message.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("");

  if (!text) throw new Error("Claude no devolvió contenido.");
  return text;
}
