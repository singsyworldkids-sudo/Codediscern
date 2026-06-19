import { NextResponse } from 'next/server'
import { openRouterChat, AUDIT_MODELS, CHAT_MODELS } from '@/lib/openrouter'

export async function GET() {
  const key = process.env.OPENROUTER_API_KEY
  if (!key) {
    return NextResponse.json({
      status: '❌ MISSING KEY',
      fix: 'Add OPENROUTER_API_KEY=sk-or-v1-... to .env.local then restart server',
    })
  }

  const results: Record<string, string> = {}

  // Test primary audit model
  try {
    const r = await openRouterChat('Say OK', 'Say OK only', [], AUDIT_MODELS[0], { maxTokens: 10 })
    results[AUDIT_MODELS[0]] = `✅ ${r.trim().slice(0, 30)}`
  } catch (e: any) {
    results[AUDIT_MODELS[0]] = `❌ ${e.message.slice(0, 80)}`
  }

  // Test chat model
  try {
    const r = await openRouterChat('Say OK', 'Say OK only', [], CHAT_MODELS[0], { maxTokens: 10 })
    results[CHAT_MODELS[0]] = `✅ ${r.trim().slice(0, 30)}`
  } catch (e: any) {
    results[CHAT_MODELS[0]] = `❌ ${e.message.slice(0, 80)}`
  }

  const allWorking = Object.values(results).every(v => v.startsWith('✅'))

  return NextResponse.json({
    status: allWorking ? '✅ ALL SYSTEMS GO' : '⚠️ SOME ISSUES',
    key: key.slice(0, 14) + '...',
    models: results,
    audit_fallback_chain: AUDIT_MODELS,
    chat_fallback_chain: CHAT_MODELS,
  })
}
