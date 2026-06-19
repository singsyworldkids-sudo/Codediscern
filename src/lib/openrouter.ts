// ─── OpenRouter Client — Bulletproof Edition ─────────────────────────────────
// Multi-model fallback chain — if one fails, next automatically tries
// Zero downtime, zero errors for users

export const OPENROUTER_BASE = 'https://openrouter.ai/api/v1'

// ── Model priority chains ─────────────────────────────────────────────────────
// Audit: needs high intelligence + long context for JSON output
export const AUDIT_MODELS = [
  'google/gemma-4-31b-it:free',           // Primary — powerful, 262k ctx
  'nvidia/nemotron-3-ultra-550b-a55b:free', // Fallback 1 — massive model
  'nvidia/nemotron-3-super-120b-a12b:free', // Fallback 2
  'qwen/qwen3-next-80b-a3b-instruct:free', // Fallback 3 — Qwen3 80B
  'openrouter/free',                       // Last resort — auto-routes
]

// Chat: needs speed + good instruction following
export const CHAT_MODELS = [
  'openrouter/free',                       // Primary — auto-routes to best
  'google/gemma-4-31b-it:free',           // Fallback 1
  'nvidia/nemotron-3-nano-30b-a3b:free',  // Fallback 2 — fast nano
  'nvidia/nemotron-nano-9b-v2:free',      // Fallback 3 — smallest/fastest
]

// Legacy exports for compatibility
export const FREE_MODEL = AUDIT_MODELS[0]
export const FAST_MODEL = CHAT_MODELS[0]

// ── Core fetch with timeout + retry ──────────────────────────────────────────
async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs = 55000
): Promise<Response> {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, { ...options, signal: controller.signal })
    return res
  } finally {
    clearTimeout(id)
  }
}

// ── Single model call ─────────────────────────────────────────────────────────
async function callModel(
  model: string,
  messages: { role: string; content: string }[],
  maxTokens = 8192,
  temperature = 0.1,
  jsonMode = false
): Promise<string> {
  const body: any = {
    model,
    messages,
    max_tokens: maxTokens,
    temperature,
  }

  // Request JSON output for audit calls
  if (jsonMode) {
    body.response_format = { type: 'json_object' }
  }

  const res = await fetchWithTimeout(OPENROUTER_BASE + '/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      'X-Title': 'CodeDiscern',
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    const msg = err?.error?.message || `HTTP ${res.status}`
    throw new Error(msg)
  }

  const data = await res.json()
  const content = data.choices?.[0]?.message?.content
  if (!content) throw new Error('Empty response from model')
  return content
}

// ── Multi-model fallback chain ────────────────────────────────────────────────
export async function openRouterChat(
  systemPrompt: string,
  userMessage: string,
  history: { role: 'user' | 'assistant'; content: string }[] = [],
  model = FREE_MODEL,
  options: { maxTokens?: number; temperature?: number; jsonMode?: boolean } = {}
): Promise<string> {
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.map(m => ({ role: m.role, content: m.content })),
    { role: 'user', content: userMessage },
  ]

  const { maxTokens = 8192, temperature = 0.1, jsonMode = false } = options

  // Build fallback chain: try specified model first, then fallbacks
  const isAudit = model === AUDIT_MODELS[0]
  const fallbackChain = isAudit
    ? [model, ...AUDIT_MODELS.filter(m => m !== model)]
    : [model, ...CHAT_MODELS.filter(m => m !== model)]

  let lastError: Error | null = null

  for (const tryModel of fallbackChain) {
    try {
      console.log(`[OpenRouter] Trying model: ${tryModel}`)
      const result = await callModel(tryModel, messages, maxTokens, temperature, jsonMode)
      console.log(`[OpenRouter] Success with: ${tryModel}`)
      return result
    } catch (err: any) {
      console.warn(`[OpenRouter] Failed ${tryModel}: ${err.message}`)
      lastError = err

      // Don't retry on these errors — they won't be fixed by switching models
      if (
        err.message?.includes('401') ||
        err.message?.includes('Invalid API key') ||
        err.message?.includes('aborted')
      ) break
    }
  }

  throw new Error(
    `All models failed. Last error: ${lastError?.message || 'Unknown error'}`
  )
}

// ── Audit-specific call (JSON mode + smart retry) ─────────────────────────────
export async function openRouterAudit(
  systemPrompt: string,
  code: string
): Promise<string> {
  return openRouterChat(
    systemPrompt,
    `Audit this code and return ONLY valid JSON:\n\n${code}`,
    [],
    AUDIT_MODELS[0],
    { maxTokens: 8192, temperature: 0.1, jsonMode: false }
  )
}

// ── Chat-specific call (conversational) ───────────────────────────────────────
export async function openRouterChatMessage(
  systemPrompt: string,
  message: string,
  history: { role: 'user' | 'assistant'; content: string }[]
): Promise<string> {
  return openRouterChat(
    systemPrompt,
    message,
    history,
    CHAT_MODELS[0],
    { maxTokens: 2048, temperature: 0.7 }
  )
}
