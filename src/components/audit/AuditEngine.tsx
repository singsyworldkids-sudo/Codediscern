'use client'
import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Loader2, Copy, Check, Trash2, Zap, Sparkles, ChevronDown, ChevronUp } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { ScoreRing } from '@/components/audit/ScoreRing'
import { CodeBlock } from '@/components/audit/CodeBlock'
import { AuditChat } from '@/components/audit/AuditChat'
import { ComplexityCard } from '@/components/audit/ComplexityCard'
import { QuickWinsCard } from '@/components/audit/QuickWinsCard'
import { LanguageBadge, CWEBadge, CategoryBadge } from '@/components/audit/Badges'
import { AuditSkeleton } from '@/components/audit/AuditSkeleton'
import { ScoreOrb3D } from '@/components/three/ScoreOrb3D'
import { TiltCard } from '@/components/ui/TiltCard'
import { getOverallScore, getScoreColor, getScoreLabel, detectLanguage } from '@/lib/utils'
import { createSupabaseClient } from '@/lib/supabase'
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

async function saveAuditToHistory(code: string, result: AuditResult) {
  try {
    const supabase = createSupabaseClient()
    const { data: authData } = await supabase.auth.getUser()
    if (!authData.user) return
    await supabase.from('audits').insert({
      user_id: authData.user.id,
      original_code: code,
      refactored_code: result.refactored_code,
      scores: result.scores,
      issues: result.issues,
      summary: result.summary,
      language: result.language || detectLanguage(code),
      framework: result.framework,
    })
    await supabase.rpc('increment_audits_used', { uid: authData.user.id }).catch(() => {})
  } catch { /* silent fail */ }
}

// ── Streaming progress indicator ─────────────────────────────────────────────
function StreamingProgress({ chunks }: { chunks: number }) {
  const stages = [
    { label: 'Detecting language', done: chunks > 2 },
    { label: 'Scanning security', done: chunks > 8 },
    { label: 'Analyzing performance', done: chunks > 14 },
    { label: 'Checking reliability', done: chunks > 20 },
    { label: 'Computing complexity', done: chunks > 26 },
    { label: 'Generating refactored code', done: chunks > 32 },
  ]
  return (
    <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-7">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center">
          <Loader2 size={18} className="text-[#C8FF00] animate-spin" />
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[3px] text-[#C8FF00]">Discernment Engine</div>
          <div className="text-sm font-bold text-white">Running Full Audit...</div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {stages.map((s, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
              s.done ? 'bg-[#C8FF00]/20 border border-[#C8FF00]/40' : 'bg-white/5 border border-white/10'
            }`}>
              {s.done
                ? <Check size={11} className="text-[#C8FF00]" />
                : <span className="w-1.5 h-1.5 rounded-full bg-white/20" />}
            </div>
            <span className={`text-[13px] transition-colors duration-300 ${s.done ? 'text-white' : 'text-neutral-600'}`}>
              {s.label}
            </span>
            {!s.done && i === stages.filter(x => x.done).length && (
              <span className="text-[10px] text-[#C8FF00] animate-pulse2 font-mono ml-auto">in progress...</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Collapsible issue card ────────────────────────────────────────────────────
function IssueCard({ issue, i }: { issue: any; i: number }) {
  const [open, setOpen] = useState(i < 2) // first 2 open by default

  const borderColor = issue.severity === 'critical'
    ? 'border-red-500/20 bg-red-500/[0.04]'
    : issue.severity === 'warning'
    ? 'border-amber-400/15 bg-amber-400/[0.04]'
    : 'border-[#C8FF00]/10 bg-[#C8FF00]/[0.03]'

  const badgeColor = issue.severity === 'critical'
    ? 'bg-red-500/15 text-red-400'
    : issue.severity === 'warning'
    ? 'bg-amber-400/15 text-amber-400'
    : 'bg-[#C8FF00]/10 text-[#C8FF00]'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.06 }}
      className={`rounded-xl border ${borderColor} overflow-hidden`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start gap-3 p-4 text-left"
      >
        <span className={`text-[9px] font-bold uppercase tracking-[1.5px] px-2 py-1 rounded font-mono flex-shrink-0 mt-0.5 ${badgeColor}`}>
          {issue.severity}
        </span>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-semibold text-neutral-200 mb-1">{issue.title}</div>
          <div className="flex items-center gap-2 flex-wrap">
            <CategoryBadge category={issue.category} />
            <CWEBadge cwe={issue.cwe} owasp={issue.owasp} />
          </div>
        </div>
        {open ? <ChevronUp size={15} className="text-neutral-600 flex-shrink-0 mt-0.5" /> : <ChevronDown size={15} className="text-neutral-600 flex-shrink-0 mt-0.5" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="px-4 pb-4 flex flex-col gap-2.5"
          >
            <p className="text-[12px] text-neutral-500 leading-relaxed">{issue.description}</p>
            {issue.impact && (
              <div className="flex items-start gap-2 bg-black/20 rounded-lg px-3 py-2 border border-white/[0.04]">
                <Sparkles size={11} className="text-[#C8FF00] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 block mb-0.5">Why it matters</span>
                  <span className="text-[12px] text-neutral-400 leading-relaxed">{issue.impact}</span>
                </div>
              </div>
            )}
            {issue.fix_hint && (
              <div className="flex items-start gap-2 bg-[#C8FF00]/[0.04] rounded-lg px-3 py-2 border border-[#C8FF00]/10">
                <Zap size={11} className="text-[#C8FF00] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 block mb-0.5">Quick Fix</span>
                  <span className="text-[12px] text-[#C8FF00] leading-relaxed font-mono">{issue.fix_hint}</span>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
export function AuditEngine({ hideHeader = false, initialCode }: { hideHeader?: boolean; initialCode?: string | null }) {
  const [code, setCode] = useState(initialCode || DEFAULT_CODE)

  // Sync when parent passes new sample code
  useEffect(() => {
    if (initialCode) {
      setCode(initialCode)
      setResult(null)
      setError(null)
    }
  }, [initialCode])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AuditResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'split' | 'original' | 'refactored'>('split')
  const [copied, setCopied] = useState(false)
  const resultsRef = useRef<HTMLDivElement>(null)

  const runAudit = useCallback(async () => {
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

      if (!res.ok) {
        throw new Error(data.error || `Server error ${res.status}`)
      }

      if (!data.refactored_code || !data.scores) {
        throw new Error('Incomplete audit result. Please try again.')
      }

      setResult(data)
      saveAuditToHistory(code, data)
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200)
    } catch (e: any) {
      const msg = e.message || 'Audit failed'
      setError(
        msg.includes('fetch') || msg.includes('network')
          ? 'Network error. Check your internet connection and try again.'
          : msg
      )
    } finally {
      setLoading(false)
    }
  }, [code])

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
                Paste Code.{' '}
                <em className="italic font-normal text-white/50" style={{ fontFamily: "'Instrument Serif', serif" }}>
                  See the Truth.
                </em>
              </h2>
              <p className="text-sm text-neutral-500 max-w-md mx-auto leading-relaxed">
                Drop any AI-generated code. Security scan, CVE detection, complexity analysis,
                refactored output — in seconds.
              </p>
            </div>
          </Reveal>
        )}

        {/* Input card */}
        <Reveal delay={0.1}>
          <TiltCard>
            <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl overflow-hidden mb-6 relative">
              <div className="absolute -right-16 -top-16 w-56 h-56 bg-[#C8FF00]/[0.05] rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center justify-between px-4 py-3 bg-[#111] border-b border-white/5 relative z-10">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="text-[11px] text-neutral-500 font-mono uppercase tracking-[2px]">
                  Paste Your Code — Any Language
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
                placeholder="// Paste your AI-generated code here — JavaScript, TypeScript, Python, Go, Rust, Java, PHP, Ruby..."
                spellCheck={false}
                className="w-full min-h-[280px] bg-transparent border-none outline-none resize-y p-5 font-mono text-[13px] text-neutral-300 leading-7 relative z-10"
              />
              <div className="flex items-center justify-between px-4 py-3 bg-[#111] border-t border-white/5 relative z-10">
                <span className="text-[11px] text-neutral-600 font-mono">
                  {code.split('\n').length} lines · {code.length} chars
                  {code.length > 12000 && (
                    <span className="text-amber-400 ml-2">⚠ Getting large</span>
                  )}
                </span>
                <button
                  onClick={runAudit}
                  disabled={loading || !code.trim()}
                  className="inline-flex items-center gap-2 h-10 px-6 rounded-full bg-[#C8FF00] text-black text-xs font-bold uppercase tracking-widest disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#d4ff1a] transition-all shadow-[0_0_20px_rgba(200,255,0,0.2)] hover:shadow-[0_0_35px_rgba(200,255,0,0.35)]"
                >
                  {loading
                    ? <><Loader2 size={14} className="animate-spin" /> Analyzing...</>
                    : <><ShieldCheck size={14} /> Run Discernment Audit</>}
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

        {/* Loading skeleton while audit runs */}
        <AnimatePresence>
          {loading && !result && <AuditSkeleton />}
        </AnimatePresence>

        <AnimatePresence>
          {result && overall !== null && (
            <motion.div
              ref={resultsRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-6"
            >
              {/* ── Scorecard ── */}
              <TiltCard>
                <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-8 relative overflow-hidden">
                  <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-[#C8FF00]/[0.04] rounded-full blur-3xl pointer-events-none" />
                  <div className="relative z-10">
                    {/* Header row */}
                    <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[3px] text-[#C8FF00] mb-2">
                          Discernment Scorecard
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                          Original Code:{' '}
                          <span style={{ color: getScoreColor(overall) }}>{getScoreLabel(overall)}</span>
                        </h3>
                        {/* Language badge */}
                        {result.language && (
                          <LanguageBadge
                            language={result.language}
                            framework={result.framework}
                            version={result.language_version}
                          />
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <ScoreOrb3D score={overall} className="w-16 h-16 hidden sm:block" />
                        <div className="flex flex-col items-end">
                          <span className="text-5xl font-bold font-mono leading-none" style={{ color: getScoreColor(overall) }}>
                            {overall}%
                          </span>
                          <span className="text-[11px] uppercase tracking-[2px] text-neutral-600 mt-1">Overall</span>
                        </div>
                      </div>
                    </div>

                    {/* Score rings — now 4 with maintainability */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-7">
                      <ScoreRing score={result.scores.security} label="Security" color="#ff5f57" />
                      <ScoreRing score={result.scores.optimization} label="Optimization" color="#febc2e" />
                      <ScoreRing score={result.scores.reliability} label="Reliability" color="#C8FF00" />
                      <ScoreRing score={result.scores.maintainability ?? 50} label="Maintainability" color="#a78bfa" />
                    </div>

                    {/* Summary */}
                    <p className="text-sm text-neutral-400 leading-relaxed bg-white/[0.02] border border-white/[0.04] rounded-xl p-5 mb-5">
                      {result.summary}
                    </p>

                    {/* Issues */}
                    <div className="flex flex-col gap-2">
                      {result.issues?.map((issue, i) => (
                        <IssueCard key={i} issue={issue} i={i} />
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>

              {/* ── Complexity Card ── */}
              {result.complexity && <ComplexityCard metrics={result.complexity} />}

              {/* ── Code diff tabs ── */}
              <div>
                <div className="flex gap-1 mb-0">
                  {(['split', 'original', 'refactored'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveTab(t)}
                      className={`px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider rounded-t-xl border border-b-0 transition-colors ${
                        activeTab === t
                          ? 'text-white bg-[#111] border-white/10'
                          : 'text-neutral-600 bg-[#0d0d0d] border-white/5 hover:text-neutral-400'
                      }`}
                    >
                      {t === 'split' ? '⚡ Split View' : t === 'original' ? '❌ Original' : '✓ Refactored'}
                    </button>
                  ))}
                </div>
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
              </div>

              {/* Copy button */}
              <div className="text-center">
                <button
                  onClick={copyCode}
                  className="inline-flex items-center gap-2 h-10 px-6 rounded-full border border-[#C8FF00]/30 text-[#C8FF00] text-xs font-semibold uppercase tracking-wider hover:bg-[#C8FF00]/5 hover:border-[#C8FF00] transition-all"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy Refactored Code'}
                </button>
              </div>

              {/* ── Recommendation ── */}
              {result.recommendation && (
                <TiltCard>
                  <div className="bg-[#0d0d0d] border border-[#C8FF00]/15 rounded-2xl p-7 relative overflow-hidden">
                    <div className="absolute -left-12 -top-12 w-48 h-48 bg-[#C8FF00]/[0.06] rounded-full blur-3xl pointer-events-none" />
                    <div className="flex items-center gap-2 mb-3 relative z-10">
                      <div className="w-9 h-9 rounded-xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center">
                        <Sparkles size={16} className="text-[#C8FF00]" />
                      </div>
                      <h3 className="text-base font-bold text-white">Why This Refactored Code Is Better For Your Project</h3>
                    </div>
                    <p className="text-sm text-neutral-300 leading-relaxed relative z-10">{result.recommendation}</p>
                  </div>
                </TiltCard>
              )}

              {/* ── Quick Wins ── */}
              {result.quick_wins?.length > 0 && <QuickWinsCard wins={result.quick_wins} />}

              {/* ── AI Chat ── */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00] animate-pulse2" />
                  Ask the Discernment Assistant
                </h3>
                <AuditChat code={code} result={result} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
