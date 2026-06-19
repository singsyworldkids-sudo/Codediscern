import { NextRequest, NextResponse } from 'next/server'
import { CHAT_SYSTEM_PROMPT } from '@/lib/gemini'
import { openRouterChatMessage, openRouterChat, CHAT_MODELS } from '@/lib/openrouter'

export const runtime = 'nodejs'
export const maxDuration = 60

function buildContext(context: any): string {
  if (!context) return ''
  let ctx = '\n\n=== CURRENT AUDIT CONTEXT (reference this in answers) ===\n'

  if (context.code) {
    ctx += `ORIGINAL CODE (${context.result?.language ?? 'unknown'}):\n`
    ctx += context.code.slice(0, 3000) + '\n\n'
  }

  if (context.result) {
    const r = context.result
    ctx += `DETECTED: ${r.language ?? '?'}${r.framework && r.framework !== 'None' ? ` + ${r.framework}` : ''}\n`
    ctx += `SCORES: Security=${r.scores?.security}/100 | Optimization=${r.scores?.optimization}/100 | Reliability=${r.scores?.reliability}/100 | Maintainability=${r.scores?.maintainability ?? '?'}/100\n`

    if (r.complexity) {
      ctx += `COMPLEXITY: Cyclomatic=${r.complexity.cyclomatic_complexity} | Cognitive=${r.complexity.cognitive_complexity} | LOC=${r.complexity.lines_of_code} | MI=${r.complexity.maintainability_index}/100\n`
    }

    ctx += `SUMMARY: ${r.summary ?? ''}\n`

    if (r.recommendation) ctx += `RECOMMENDATION: ${r.recommendation}\n`

    if (Array.isArray(r.issues) && r.issues.length) {
      ctx += `\n${r.issues.length} ISSUES FOUND:\n`
      r.issues.forEach((iss: any, i: number) => {
        ctx += `${i + 1}. [${(iss.severity ?? 'info').toUpperCase()}][${iss.category ?? 'general'}]`
        if (iss.cwe) ctx += ` ${iss.cwe}`
        ctx += ` — ${iss.title}\n`
        ctx += `   What: ${iss.description}\n`
        ctx += `   Impact: ${iss.impact}\n`
        ctx += `   Fix: ${iss.fix_hint}\n`
      })
    }

    if (r.quick_wins?.length) {
      ctx += `\nQUICK WINS: ${r.quick_wins.join(' | ')}\n`
    }

    if (r.refactored_code) {
      ctx += `\nREFACTORED CODE:\n${r.refactored_code.slice(0, 3000)}\n`
    }
  }

  ctx += '=== END CONTEXT ===\n'
  return ctx
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    const { message, history, context } = body

    if (!message?.trim()) {
      return NextResponse.json({ error: 'No message provided' }, { status: 400 })
    }
    if (message.length > 5000) {
      return NextResponse.json({ error: 'Message too long.' }, { status: 400 })
    }

    const contextBlock = buildContext(context)
    const fullSystem = CHAT_SYSTEM_PROMPT + contextBlock

    const chatHistory = (Array.isArray(history) ? history.slice(-12) : [])
      .map((m: any) => ({
        role: (m.role === 'assistant' ? 'assistant' : 'user') as 'user' | 'assistant',
        content: String(m.content || '').slice(0, 2000),
      }))

    // Main reply
    const reply = await openRouterChatMessage(fullSystem, message, chatHistory)

    // Smart follow-up suggestions (non-blocking, silent fail)
    let suggestions: string[] = []
    try {
      const issueNames = context?.result?.issues
        ?.slice(0, 3)
        ?.map((i: any) => i.title)
        ?.join(', ') ?? 'none'

      const suggPrompt = `Based on this developer's question about their code audit, suggest 3 short follow-up questions they might ask next.

User asked: "${message.slice(0, 300)}"
Issues in their code: ${issueNames}
Language: ${context?.result?.language ?? 'unknown'}

Return ONLY a JSON array of exactly 3 short strings (under 10 words each). Example: ["How do I test this?", "What causes this bug?", "Any tools to help?"]`

      const suggRaw = await openRouterChat(
        'You suggest follow-up developer questions. Return ONLY a JSON array of 3 strings.',
        suggPrompt,
        [],
        CHAT_MODELS[2], // use lighter model for suggestions
        { maxTokens: 150, temperature: 0.8 }
      )

      const cleaned = suggRaw.replace(/```json|```/g, '').trim()
      const parsed = JSON.parse(cleaned.match(/\[[\s\S]*\]/)?.[0] || '[]')
      if (Array.isArray(parsed) && parsed.length) {
        suggestions = parsed.slice(0, 3).map(String)
      }
    } catch {
      // Default fallbacks — always useful
      suggestions = [
        'How can I prevent this type of bug?',
        'What testing would catch this?',
        'Any linting rules to enforce this?',
      ]
    }

    return NextResponse.json({ reply, suggestions })

  } catch (err: any) {
    console.error('[Chat Error]', err.message)
    return NextResponse.json(
      { error: err?.message?.includes('All models failed')
        ? 'AI is busy. Please try again in a moment.'
        : 'Chat failed. Please try again.' },
      { status: 500 }
    )
  }
}
