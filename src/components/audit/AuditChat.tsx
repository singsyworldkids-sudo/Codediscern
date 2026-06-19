'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Loader2, Bot, Sparkles, MessageCircle, RefreshCw } from 'lucide-react'
import { TiltCard } from '@/components/ui/TiltCard'
import type { AuditResult, ChatMessage } from '@/types'

const DEFAULT_SUGGESTIONS = [
  'Why is the refactored code better for my project?',
  'Explain the most critical issue in detail',
  'How can I prevent these bugs in the future?',
  'Walk me through the security fixes line by line',
]

function MarkdownLite({ content }: { content: string }) {
  const parts = content.split(/(```[\s\S]*?```)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('```')) {
          const langMatch = part.match(/```(\w+)?/)
          const lang = langMatch?.[1] || ''
          const code = part.replace(/```(\w*)\n?/, '').replace(/```$/, '').trim()
          return (
            <div key={i} className="my-2">
              {lang && <div className="text-[9px] font-mono uppercase tracking-widest text-neutral-600 mb-1 px-1">{lang}</div>}
              <pre className="bg-black/50 border border-white/5 rounded-lg p-3 overflow-x-auto font-mono text-[11px] text-[#C8FF00] leading-6">
                {code}
              </pre>
            </div>
          )
        }
        // bold, inline code
        const inlineParts = part.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
        return (
          <span key={i}>
            {inlineParts.map((bp, j) => {
              if (bp.startsWith('**') && bp.endsWith('**'))
                return <strong key={j} className="font-semibold text-white">{bp.slice(2, -2)}</strong>
              if (bp.startsWith('`') && bp.endsWith('`'))
                return <code key={j} className="bg-white/10 text-[#C8FF00] rounded px-1 font-mono text-[11px]">{bp.slice(1, -1)}</code>
              return <span key={j}>{bp}</span>
            })}
          </span>
        )
      })}
    </>
  )
}

export function AuditChat({ code, result }: { code: string; result: AuditResult }) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>(DEFAULT_SUGGESTIONS)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  async function send(text?: string) {
    const content = (text ?? input).trim()
    if (!content || loading) return

    const newMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', content, timestamp: Date.now() },
    ]
    setMessages(newMessages)
    setInput('')
    setLoading(true)
    setSuggestions([])

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          history: newMessages,
          context: { code, result },
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply, timestamp: Date.now() },
      ])

      // Update smart suggestions from AI
      if (Array.isArray(data.suggestions) && data.suggestions.length) {
        setSuggestions(data.suggestions)
      } else {
        setSuggestions(DEFAULT_SUGGESTIONS.slice(0, 3))
      }
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `⚠️ ${e.message || 'Something went wrong. Please try again.'}` },
      ])
    } finally {
      setLoading(false)
    }
  }

  function clearChat() {
    setMessages([])
    setSuggestions(DEFAULT_SUGGESTIONS)
  }

  return (
    <TiltCard glow={false}>
      <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl overflow-hidden relative">
        <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-[#C8FF00]/[0.04] rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center flex-shrink-0">
              <Bot size={18} className="text-[#C8FF00]" />
            </div>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                Discernment Assistant
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00] animate-pulse2" />
              </div>
              <div className="text-[11px] text-neutral-500">
                {result.language && `${result.language} · `}
                {result.issues?.length ?? 0} issues · Audit context loaded
              </div>
            </div>
          </div>
          {messages.length > 0 && (
            <button onClick={clearChat} className="flex items-center gap-1 text-[11px] text-neutral-600 hover:text-white transition-colors">
              <RefreshCw size={11} /> Clear
            </button>
          )}
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="max-h-[500px] overflow-y-auto px-5 py-4 flex flex-col gap-4 relative z-10">
          {messages.length === 0 && (
            <div className="flex flex-col gap-2">
              <p className="text-xs text-neutral-500 mb-1 flex items-center gap-1.5">
                <Sparkles size={12} className="text-[#C8FF00]" /> Suggested questions:
              </p>
              {suggestions.map((s, i) => (
                <motion.button
                  key={s}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => send(s)}
                  className="text-left text-[13px] text-neutral-400 bg-white/[0.02] border border-white/[0.06] rounded-xl px-4 py-3 hover:border-[#C8FF00]/20 hover:text-white hover:bg-[#C8FF00]/[0.03] transition-all"
                >
                  {s}
                </motion.button>
              ))}
            </div>
          )}

          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.role === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bot size={13} className="text-[#C8FF00]" />
                </div>
              )}
              <div className={`max-w-[88%] rounded-xl px-4 py-3 text-[13px] leading-relaxed ${
                m.role === 'user'
                  ? 'bg-[#C8FF00] text-black font-medium'
                  : 'bg-white/[0.03] border border-white/[0.06] text-neutral-300'
              }`}>
                <MarkdownLite content={m.content} />
              </div>
            </motion.div>
          ))}

          {loading && (
            <div className="flex gap-2.5 justify-start">
              <div className="w-7 h-7 rounded-lg bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot size={13} className="text-[#C8FF00]" />
              </div>
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3 flex items-center gap-2">
                <Loader2 size={13} className="animate-spin text-[#C8FF00]" />
                <span className="text-[12px] text-neutral-500">Thinking deeply...</span>
              </div>
            </div>
          )}

          {/* Smart follow-up suggestions after reply */}
          {messages.length > 0 && !loading && suggestions.length > 0 && (
            <div className="flex flex-col gap-1.5 pt-1">
              <p className="text-[10px] text-neutral-600 flex items-center gap-1">
                <Sparkles size={10} className="text-[#C8FF00]" /> Follow-up:
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => send(s)}
                    className="text-[11px] text-neutral-500 border border-white/[0.06] rounded-full px-3 py-1 hover:border-[#C8FF00]/20 hover:text-white transition-all bg-white/[0.02]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-white/5 p-3 flex items-center gap-2 relative z-10">
          <div className="relative flex-1">
            <MessageCircle size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-600" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
              placeholder="Ask about your code, CVEs, fixes, or security best practices..."
              className="w-full h-11 pl-9 pr-4 bg-white/[0.03] border border-white/10 rounded-xl text-[13px] text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#C8FF00]/40 transition-colors"
            />
          </div>
          <button
            onClick={() => send()}
            disabled={loading || !input.trim()}
            className="w-11 h-11 rounded-xl bg-[#C8FF00] text-black flex items-center justify-center disabled:opacity-40 hover:bg-[#d4ff1a] transition-colors flex-shrink-0 shadow-[0_0_15px_rgba(200,255,0,0.2)]"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </TiltCard>
  )
}
