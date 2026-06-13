import { NextRequest, NextResponse } from 'next/server'
import { genAI, AUDIT_SYSTEM_PROMPT } from '@/lib/gemini'

export const runtime = 'nodejs'
export const maxDuration = 60

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json()

    if (!code || typeof code !== 'string' || !code.trim()) {
      return NextResponse.json({ error: 'No code provided' }, { status: 400 })
    }

    if (code.length > 12000) {
      return NextResponse.json(
        { error: 'Code too long. Max 12,000 characters.' },
        { status: 400 }
      )
    }

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      systemInstruction: AUDIT_SYSTEM_PROMPT,
      generationConfig: {
        responseMimeType: 'application/json',
        maxOutputTokens: 4096,
      },
    })

    const result = await model.generateContent(`Audit this code:\n\n${code}`)
    const text = result.response.text()

    // Strip markdown fences if present (just in case)
    const cleaned = text.replace(/```json|```/g, '').trim()

    let parsed
    try {
      parsed = JSON.parse(cleaned)
    } catch {
      return NextResponse.json(
        { error: 'Audit engine returned malformed response. Please try again.' },
        { status: 500 }
      )
    }

    // Validate shape
    if (
      !parsed.refactored_code ||
      !parsed.scores ||
      typeof parsed.scores.security !== 'number' ||
      typeof parsed.scores.optimization !== 'number' ||
      typeof parsed.scores.reliability !== 'number'
    ) {
      return NextResponse.json(
        { error: 'Audit engine returned incomplete results. Please try again.' },
        { status: 500 }
      )
    }

    return NextResponse.json(parsed)
  } catch (err: any) {
    console.error('Audit error:', err)
    return NextResponse.json(
      { error: err?.message || 'Internal server error during audit' },
      { status: 500 }
    )
  }
}
