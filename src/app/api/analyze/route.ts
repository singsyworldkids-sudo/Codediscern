import { NextRequest, NextResponse } from 'next/server'
import { AUDIT_SYSTEM_PROMPT } from '@/lib/gemini'
import { openRouterAudit } from '@/lib/openrouter'

export const runtime = 'nodejs'
export const maxDuration = 60

// ── JSON extraction with multiple fallback strategies ─────────────────────────
function extractJSON(raw: string): any {
  const strategies = [
    // 1. Direct parse
    () => JSON.parse(raw),
    // 2. Strip markdown fences
    () => JSON.parse(raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()),
    // 3. Extract first {...} block
    () => {
      const match = raw.match(/\{[\s\S]*\}/)
      if (!match) throw new Error('No JSON block found')
      return JSON.parse(match[0])
    },
    // 4. Find largest {...} block
    () => {
      const matches = [...raw.matchAll(/\{[\s\S]*?\}/g)]
      const largest = matches.sort((a, b) => b[0].length - a[0].length)[0]
      if (!largest) throw new Error('No JSON found')
      return JSON.parse(largest[0])
    },
    // 5. Fix common JSON issues (trailing commas, unescaped quotes)
    () => {
      const fixed = raw
        .replace(/```json\n?/g, '').replace(/```\n?/g, '')
        .replace(/,(\s*[}\]])/g, '$1')     // trailing commas
        .replace(/\n/g, '\\n')              // unescaped newlines in strings
        .trim()
      return JSON.parse(fixed)
    },
  ]

  for (const strategy of strategies) {
    try { return strategy() } catch { continue }
  }
  throw new Error('Could not parse JSON from response')
}

// ── Normalize audit result ─────────────────────────────────────────────────────
function normalizeAudit(parsed: any, code: string) {
  parsed.language = parsed.language ?? 'javascript'
  parsed.language_version = parsed.language_version ?? 'unknown'
  parsed.framework = parsed.framework ?? 'None'
  parsed.scores = {
    security: clamp(parsed.scores?.security ?? 50),
    optimization: clamp(parsed.scores?.optimization ?? 50),
    reliability: clamp(parsed.scores?.reliability ?? 50),
    maintainability: clamp(parsed.scores?.maintainability ?? 50),
  }
  parsed.complexity = parsed.complexity ?? {
    cyclomatic_complexity: estimateCyclomatic(code),
    cognitive_complexity: estimateCyclomatic(code) * 1.5 | 0,
    lines_of_code: code.split('\n').filter(l => l.trim()).length,
    maintainability_index: 60,
    duplication_risk: 'unknown',
    test_coverage_estimate: 'unknown',
  }
  parsed.issues = (parsed.issues ?? []).slice(0, 10).map((iss: any) => ({
    severity: ['critical','warning','info'].includes(iss.severity) ? iss.severity : 'info',
    category: ['security','performance','reliability','maintainability'].includes(iss.category) ? iss.category : 'reliability',
    cwe: iss.cwe || null,
    owasp: iss.owasp || null,
    title: iss.title ?? 'Issue found',
    description: iss.description ?? '',
    impact: iss.impact ?? 'May cause issues in production.',
    fix_hint: iss.fix_hint ?? iss.fix ?? '',
  }))
  parsed.refactored_code = parsed.refactored_code ?? parsed.fixed_code ?? parsed.improved_code ?? code
  parsed.summary = parsed.summary ?? 'Audit completed. Review the issues above.'
  parsed.recommendation = parsed.recommendation ?? 'Apply the fixes shown in the refactored code and run your test suite.'
  parsed.quick_wins = Array.isArray(parsed.quick_wins) ? parsed.quick_wins.slice(0, 5) : []
  return parsed
}

function clamp(n: number) { return Math.max(0, Math.min(100, Math.round(n))) }

function estimateCyclomatic(code: string): number {
  const patterns = /\b(if|else|for|while|switch|case|catch|&&|\|\||ternary|\?)\b/g
  return (code.match(patterns) || []).length + 1
}

// ── Main handler ──────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    const { code } = body

    if (!code || typeof code !== 'string' || !code.trim()) {
      return NextResponse.json({ error: 'No code provided.' }, { status: 400 })
    }
    if (code.length > 20000) {
      return NextResponse.json({ error: 'Code too long. Max 20,000 characters.' }, { status: 400 })
    }

    // Run audit with fallback model chain
    const raw = await openRouterAudit(AUDIT_SYSTEM_PROMPT, code)

    // Extract JSON with multiple fallback strategies
    let parsed: any
    try {
      parsed = extractJSON(raw)
    } catch {
      // If all extraction fails — return a helpful structured error response
      return NextResponse.json({
        error: 'AI returned unstructured response. Please try again.',
        raw_preview: raw.slice(0, 200),
      }, { status: 500 })
    }

    // Normalize + fill any missing fields
    const result = normalizeAudit(parsed, code)

    return NextResponse.json(result)

  } catch (err: any) {
    console.error('[Audit Error]', err.message)

    const msg = err.message || 'Unknown error'
    const status =
      msg.includes('401') ? 401 :
      msg.includes('429') || msg.includes('rate') ? 429 :
      msg.includes('timeout') || msg.includes('aborted') ? 504 :
      500

    const userMsg =
      status === 401 ? 'Invalid API key. Check OPENROUTER_API_KEY in .env.local' :
      status === 429 ? 'Rate limited. Wait 30 seconds and try again.' :
      status === 504 ? 'Request timed out. Try with shorter code.' :
      msg.includes('All models failed') ? 'All AI models are busy. Please try again in 1 minute.' :
      'Audit failed. Please try again.'

    return NextResponse.json({ error: userMsg }, { status })
  }
}
