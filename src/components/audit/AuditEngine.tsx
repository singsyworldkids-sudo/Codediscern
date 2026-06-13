'use client'
import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Loader2, Copy, Check, Trash2 } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { ScoreRing } from '@/components/audit/ScoreRing'
import { CodeBlock } from '@/components/audit/CodeBlock'
import { TiltCard } from '@/components/ui/TiltCard'
import { getOverallScore, getScoreColor, getScoreLabel } from '@/lib/utils'
import type { AuditResult } from '@/types'

const DEFAULT_CODE = `// AI-generated auth function — paste your own code here
async function loginUser(username, password) {
  const query = "SELECT * FROM users WHERE username = '" 
    + username + "' AND password = '" + password + "'";
  const result = await db.query(query);
  
  if (result.rows.length > 0) {
    const user = result.rows[0];
    const token = jwt.sign(user, 'secret123', { expiresIn: '30d' });
    localStorage.setItem('token', JSON.stringify(user));
    return { success: true, token, user };
  }
  return { success: false };
}`

export function AuditEngine({ hideHeader = false }: { hideHeader?: boolean }) {
  const [code, setCode] = useState(DEFAULT_CODE)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AuditResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'split' | 'original' | 'refactored'>('split')
  const [copied, setCopied] = useState(false)
  const resultsRef = useRef<HTMLDivElement>(null)

  async function runAudit() {
    if (!code.trim()) return
    setLoading(true)
    setResult(null)
    setError(null)

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Audit failed')
      setResult(data)
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    } catch (e: any) {
      setError(e.message || 'Audit failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function copyCode() {
    if (!result) return
    navigator.clipboard?.writeText(result.refactored_code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const overall = result ? getOverallScore(result.scores) : null

  return (
    <section id="audit" className="py-20 px-6 bg-[#070707] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#C8FF00]/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {!hideHeader && (
        <Reveal>
          <div className="text-center mb-12">
            <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">Live Engine</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
              Paste Code.
              <br />
              <em className="italic font-normal text-white/50" style={{ fontFamily: "'Instrument Serif', serif" }}>
                See the Truth.
              </em>
            </h2>
            <p className="text-sm text-neutral-500 max-w-md mx-auto leading-relaxed">
              Drop any AI-generated code below. The Discernment Engine will tear it apart
              and hand you something production-ready.
            </p>
          </div>
        </Reveal>
        )}

        {/* Input card */}
        <Reveal delay={0.1}>
          <TiltCard>
          <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl overflow-hidden mb-6 relative">
            <div className="absolute -right-16 -top-16 w-56 h-56 bg-[#C8FF00]/[0.05] rounded-full blur-3xl pointer-events-none" />
            <div className="flex items-center justify-between px-4 py-3 bg-[#111] border-b border-white/5">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[11px] text-neutral-500 font-mono uppercase tracking-[2px]">
                Your AI-Generated Code
              </span>
              <button
                onClick={() => { setCode(''); setResult(null) }}
                className="flex items-center gap-1.5 text-[11px] text-neutral-500 hover:text-white px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] transition-colors"
              >
                <Trash2 size={11} /> Clear
              </button>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="// Paste your AI-generated code here..."
              spellCheck={false}
              className="w-full min-h-[260px] bg-transparent border-none outline-none resize-y p-5 font-mono text-[13px] text-neutral-300 leading-7"
            />
            <div className="flex items-center justify-between px-4 py-3 bg-[#111] border-t border-white/5">
              <span className="text-[11px] text-neutral-600 font-mono">
                {code.split('\n').length} lines · {code.length} chars
              </span>
              <button
                onClick={runAudit}
                disabled={loading || !code.trim()}
                className="inline-flex items-center gap-2 h-10 px-6 rounded-full bg-[#C8FF00] text-black text-xs font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#d4ff1a] transition-all shadow-[0_0_20px_rgba(200,255,0,0.2)] hover:shadow-[0_0_35px_rgba(200,255,0,0.35)]"
              >
                {loading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <ShieldCheck size={14} />
                    Run Discernment Audit
                  </>
                )}
              </button>
            </div>
          </div>
          </TiltCard>
        </Reveal>

        {error && (
          <div className="bg-red-500/[0.08] border border-red-500/20 text-red-400 rounded-xl px-5 py-4 text-sm mb-6">
            {error}
          </div>
        )}

        <AnimatePresence>
          {result && overall !== null && (
            <motion.div
              ref={resultsRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-6"
            >
              {/* Scorecard */}
              <TiltCard>
              <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-[#C8FF00]/[0.04] rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10">
                <div className="flex justify-between items-start mb-8 flex-wrap gap-4">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[3px] text-[#C8FF00] mb-2">
                      Discernment Scorecard
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      Original Code Quality:{' '}
                      <span style={{ color: getScoreColor(overall) }}>{getScoreLabel(overall)}</span>
                    </h3>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-5xl font-bold font-mono leading-none" style={{ color: getScoreColor(overall) }}>
                      {overall}%
                    </span>
                    <span className="text-[11px] uppercase tracking-[2px] text-neutral-600 mt-1">Overall</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-7">
                  <ScoreRing score={result.scores.security} label="Security" color="#ff5f57" />
                  <ScoreRing score={result.scores.optimization} label="Optimization" color="#febc2e" />
                  <ScoreRing score={result.scores.reliability} label="Reliability" color="#C8FF00" />
                </div>

                <p className="text-sm text-neutral-400 leading-relaxed bg-white/[0.02] border border-white/[0.04] rounded-xl p-5 mb-5">
                  {result.summary}
                </p>

                <div className="flex flex-col gap-2.5">
                  {result.issues?.map((issue, i) => (
                    <div
                      key={i}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border ${
                        issue.severity === 'critical'
                          ? 'bg-red-500/[0.06] border-red-500/15'
                          : issue.severity === 'warning'
                          ? 'bg-amber-400/[0.06] border-amber-400/15'
                          : 'bg-[#C8FF00]/[0.04] border-[#C8FF00]/10'
                      }`}
                    >
                      <span
                        className={`text-[9px] font-bold uppercase tracking-[1.5px] px-2 py-1 rounded font-mono whitespace-nowrap mt-0.5 ${
                          issue.severity === 'critical'
                            ? 'bg-red-500/15 text-red-400'
                            : issue.severity === 'warning'
                            ? 'bg-amber-400/15 text-amber-400'
                            : 'bg-[#C8FF00]/10 text-[#C8FF00]'
                        }`}
                      >
                        {issue.severity}
                      </span>
                      <div>
                        <div className="text-[13px] font-semibold text-neutral-200 mb-0.5">{issue.title}</div>
                        <div className="text-xs text-neutral-500 leading-relaxed">{issue.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
                </div>
              </div>
              </TiltCard>

              {/* Tabs */}
              <div className="flex gap-1">
                {(['split', 'original', 'refactored'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={`px-4.5 py-2.5 text-[11px] font-semibold uppercase tracking-wider rounded-t-lg border border-b-0 transition-colors ${
                      activeTab === t
                        ? 'text-white bg-[#111] border-white/10'
                        : 'text-neutral-600 bg-[#0d0d0d] border-white/5'
                    }`}
                  >
                    {t === 'split' ? '⚡ Split View' : t === 'original' ? '❌ Original' : '✓ Refactored'}
                  </button>
                ))}
              </div>

              {/* Code panel */}
              <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-b-2xl rounded-tr-2xl overflow-hidden grid md:grid-cols-2 max-h-[500px]">
                {(activeTab === 'split' || activeTab === 'original') && (
                  <div className={`overflow-auto ${activeTab === 'split' ? 'md:border-r border-white/[0.06]' : 'md:col-span-2'}`}>
                    <div className="sticky top-0 flex items-center gap-2 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[2px] border-b border-white/5 font-mono text-[#ff5f57] bg-[#0d0d0d] z-10">
                      ❌ Original Code
                    </div>
                    <CodeBlock code={code} type="old" />
                  </div>
                )}
                {(activeTab === 'split' || activeTab === 'refactored') && (
                  <div className={`overflow-auto ${activeTab !== 'split' ? 'md:col-span-2' : ''}`}>
                    <div className="sticky top-0 flex items-center gap-2 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[2px] border-b border-white/5 font-mono text-[#C8FF00] bg-[#0d0d0d] z-10">
                      ✓ Refactored Code
                    </div>
                    <CodeBlock code={result.refactored_code} type="new" />
                  </div>
                )}
              </div>

              <div className="text-center">
                <button
                  onClick={copyCode}
                  className="inline-flex items-center gap-2 h-10 px-6 rounded-full border border-[#C8FF00]/30 text-[#C8FF00] text-xs font-semibold uppercase tracking-wider hover:bg-[#C8FF00]/5 hover:border-[#C8FF00] transition-all"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy Refactored Code'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
