'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  ShieldCheck, LogOut, Plus, History, TrendingUp,
  AlertTriangle, Loader2, Settings, Sparkles, Activity,
  Shield, Zap
} from 'lucide-react'
import { createSupabaseClient } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { Counter } from '@/components/ui/Counter'
import { TiltCard } from '@/components/ui/TiltCard'
import { ScoreOrb3D } from '@/components/three/ScoreOrb3D'
import {
  getScoreColor, getOverallScore, formatRelativeDate,
  truncateCode, getSeverityCount, getLanguageColor
} from '@/lib/utils'
import type { AuditHistory, UserProfile } from '@/types'

export default function DashboardPage() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [history, setHistory] = useState<AuditHistory[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createSupabaseClient()

  useEffect(() => {
    async function load() {
      const { data: authData } = await supabase.auth.getUser()
      if (!authData.user) { router.push('/login'); return }

      const { data: profile } = await supabase
        .from('profiles').select('*').eq('id', authData.user.id).single()

      setUser(profile || {
        id: authData.user.id,
        email: authData.user.email || '',
        plan: 'free', audits_used: 0, audits_limit: 5,
        created_at: authData.user.created_at,
      })

      const { data: audits } = await supabase
        .from('audits').select('*').eq('user_id', authData.user.id)
        .order('created_at', { ascending: false }).limit(20)

      setHistory(audits || [])
      setLoading(false)
    }
    load()
  }, [router, supabase])

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505]">
        <div className="relative">
          <div className="absolute inset-0 bg-[#C8FF00]/20 rounded-full blur-2xl animate-pulse2" />
          <Loader2 className="animate-spin text-[#C8FF00] relative z-10" size={32} />
        </div>
      </div>
    )
  }

  const avgScore = history.length
    ? Math.round(history.reduce((acc, h) => acc + getOverallScore(h.scores), 0) / history.length)
    : 0

  const totalCritical = history.reduce((acc, h) => acc + getSeverityCount(h.issues).critical, 0)
  const totalWarnings = history.reduce((acc, h) => acc + getSeverityCount(h.issues).warning, 0)
  const usagePct = Math.min(100, ((user?.audits_used ?? 0) / (user?.audits_limit ?? 5)) * 100)

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Cinematic background */}
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_40%,transparent_100%)] pointer-events-none opacity-60" />
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#C8FF00]/[0.05] rounded-full blur-[140px] pointer-events-none animate-glow-pulse" />

      {/* Nav */}
      <nav className="border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center overflow-hidden group-hover:shadow-[0_0_20px_rgba(200,255,0,0.3)] transition-shadow">
              <Image src="/logo.png" alt="CodeDiscern" width={36} height={36} className="object-contain" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">
              Code<span className="text-[#C8FF00]">Discern</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-500 uppercase tracking-widest hidden sm:inline font-mono">{user?.email}</span>
            <Link href="/dashboard/settings" className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-white transition-colors px-3 py-2">
              <Settings size={14} /> Settings
            </Link>
            <button onClick={handleLogout} className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-white transition-colors px-3 py-2">
              <LogOut size={14} /> Log out
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-bold uppercase tracking-[2px] text-neutral-400 mb-4">
              <Sparkles size={11} className="text-[#C8FF00]" /> Discernment Dashboard
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2 leading-[1.05]">
              Welcome back{user?.full_name ? (
                <span className="text-white/40 italic font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
                  , {user.full_name.split(' ')[0]}
                </span>
              ) : '.'}
            </h1>
            <p className="text-sm text-neutral-500">Your code quality is improving. Keep auditing.</p>
          </div>
          <Link href="/audit">
            <Button variant="primary" size="lg" icon={<Plus size={16} />}>New Audit</Button>
          </Link>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {/* Audits used */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <TiltCard>
              <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-6 relative overflow-hidden group hover:border-[#C8FF00]/20 transition-colors h-full">
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#C8FF00]/[0.05] rounded-full blur-2xl" />
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <div className="w-9 h-9 rounded-xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center">
                    <History size={16} className="text-[#C8FF00]" />
                  </div>
                  <span className="text-[11px] uppercase tracking-widest text-neutral-500">Audits</span>
                </div>
                <div className="text-4xl font-bold font-mono text-white mb-1 relative z-10">
                  <Counter target={user?.audits_used ?? history.length} />
                  <span className="text-neutral-600 text-2xl"> / {user?.audits_limit ?? 5}</span>
                </div>
                <div className="text-[11px] text-neutral-600 uppercase tracking-widest mb-3 relative z-10">
                  {(user?.plan ?? 'free').toUpperCase()} PLAN
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden relative z-10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${usagePct}%` }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="h-full rounded-full shadow-[0_0_10px_rgba(200,255,0,0.5)]"
                    style={{ background: usagePct > 80 ? '#ff5f57' : '#C8FF00' }}
                  />
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Avg score */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <TiltCard>
              <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-6 relative overflow-hidden hover:border-[#C8FF00]/20 transition-colors h-full">
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <div className="w-9 h-9 rounded-xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center">
                    <TrendingUp size={16} className="text-[#C8FF00]" />
                  </div>
                  <span className="text-[11px] uppercase tracking-widest text-neutral-500">Avg Score</span>
                </div>
                <div className="flex items-center gap-3 relative z-10">
                  <div className="text-4xl font-bold font-mono mb-1" style={{ color: history.length ? getScoreColor(avgScore) : '#555' }}>
                    {history.length ? <Counter target={avgScore} suffix="%" /> : '—'}
                  </div>
                  {history.length > 0 && <ScoreOrb3D score={avgScore} className="w-10 h-10" />}
                </div>
                {/* Sparkline */}
                <div className="flex items-end gap-0.5 h-8 mt-3 relative z-10">
                  {history.slice(0, 14).reverse().map((h, i) => {
                    const s = getOverallScore(h.scores)
                    return (
                      <motion.div key={h.id}
                        initial={{ height: 0 }} animate={{ height: `${Math.max(15, s)}%` }}
                        transition={{ delay: 0.4 + i * 0.03 }}
                        className="flex-1 rounded-sm opacity-70"
                        style={{ background: getScoreColor(s) }}
                      />
                    )
                  })}
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Critical issues */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <TiltCard>
              <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-6 relative overflow-hidden hover:border-red-500/20 transition-colors h-full">
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <Shield size={16} className="text-red-400" />
                  </div>
                  <span className="text-[11px] uppercase tracking-widest text-neutral-500">Critical Bugs</span>
                </div>
                <div className="text-4xl font-bold font-mono text-red-400 mb-1 relative z-10">
                  <Counter target={totalCritical} />
                </div>
                <div className="text-[11px] text-neutral-600 uppercase tracking-widest relative z-10 flex items-center gap-1.5">
                  <Activity size={11} className="text-red-400" /> {totalWarnings} warnings also caught
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Languages used */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <TiltCard>
              <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-6 relative overflow-hidden hover:border-[#C8FF00]/20 transition-colors h-full">
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <div className="w-9 h-9 rounded-xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center">
                    <Zap size={16} className="text-[#C8FF00]" />
                  </div>
                  <span className="text-[11px] uppercase tracking-widest text-neutral-500">Languages</span>
                </div>
                <div className="flex flex-wrap gap-1.5 relative z-10">
                  {[...new Set(history.map(h => h.language).filter(Boolean))].slice(0, 6).map(lang => (
                    <span key={lang}
                      className="text-[10px] font-bold uppercase px-2 py-1 rounded-md"
                      style={{ background: getLanguageColor(lang) + '20', color: getLanguageColor(lang), border: `1px solid ${getLanguageColor(lang)}40` }}
                    >
                      {lang}
                    </span>
                  ))}
                  {history.length === 0 && <span className="text-neutral-600 text-sm">No audits yet</span>}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* History */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00] animate-pulse2" />
            Audit History
          </h2>
          <span className="text-xs text-neutral-600 font-mono">{history.length} total</span>
        </div>

        {history.length === 0 ? (
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0d0d0d] border border-white/[0.07] rounded-2xl p-14 text-center relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[200px] bg-[#C8FF00]/[0.04] rounded-full blur-[80px]" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center mx-auto mb-5">
                <ShieldCheck size={24} className="text-[#C8FF00]" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">No audits yet</h3>
              <p className="text-sm text-neutral-500 mb-6 max-w-xs mx-auto">Run your first code audit to see your security scores and history here.</p>
              <Link href="/audit"><Button variant="primary" size="md">Run Your First Audit</Button></Link>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-3">
            {history.map((h, i) => {
              const overall = getOverallScore(h.scores)
              const color = getScoreColor(overall)
              const counts = getSeverityCount(h.issues)
              const langColor = getLanguageColor(h.language)
              return (
                <motion.div key={h.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <TiltCard glow={false}>
                    <div className="bg-[#0d0d0d] border border-white/[0.07] rounded-xl p-5 hover:border-white/[0.15] transition-colors group">
                      <div className="flex items-center gap-4">
                        {/* Score orb */}
                        <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-mono font-bold text-sm border-2 relative"
                          style={{ color, borderColor: color + '40' }}>
                          <div className="absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-30 transition-opacity" style={{ background: color }} />
                          <span className="relative z-10">{overall}</span>
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md"
                              style={{ background: langColor + '20', color: langColor, border: `1px solid ${langColor}40` }}>
                              {h.language || 'code'}
                            </span>
                            {h.framework && h.framework !== 'None' && (
                              <span className="text-[10px] text-neutral-500 border border-white/10 px-2 py-0.5 rounded-md">{h.framework}</span>
                            )}
                            <span className="text-[11px] text-neutral-600">{formatRelativeDate(h.created_at)}</span>
                          </div>
                          <pre className="text-xs text-neutral-500 font-mono truncate">{truncateCode(h.original_code, 1)}</pre>
                        </div>

                        {/* Issues summary */}
                        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
                          {counts.critical > 0 && (
                            <span className="flex items-center gap-1 text-[11px] font-mono text-red-400 bg-red-500/10 px-2 py-1 rounded-md">
                              <AlertTriangle size={10} /> {counts.critical}
                            </span>
                          )}
                          {counts.warning > 0 && (
                            <span className="text-[11px] font-mono text-amber-400 bg-amber-400/10 px-2 py-1 rounded-md">
                              ⚠ {counts.warning}
                            </span>
                          )}
                        </div>

                        {/* Score breakdown */}
                        <div className="hidden lg:flex gap-3 text-[11px] font-mono flex-shrink-0">
                          <ScoreMini label="SEC" value={h.scores.security} color="#ff5f57" />
                          <ScoreMini label="OPT" value={h.scores.optimization} color="#febc2e" />
                          <ScoreMini label="REL" value={h.scores.reliability} color="#C8FF00" />
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}

function ScoreMini({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="text-center">
      <div className="font-bold" style={{ color }}>{value}</div>
      <div className="text-neutral-600 text-[10px]">{label}</div>
    </div>
  )
}
