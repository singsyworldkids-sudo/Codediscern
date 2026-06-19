'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const TYPE_WORDS = ['Broken.', 'Vulnerable.', 'Unoptimized.', 'Risky.', 'Untested.']

function TypeWriter() {
  const [idx, setIdx] = useState(0)
  const [char, setChar] = useState(0)
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const current = TYPE_WORDS[idx]
    const speed = deleting ? 40 : 80
    const t = setTimeout(() => {
      if (!deleting && char < current.length) setChar((c) => c + 1)
      else if (!deleting && char === current.length) setTimeout(() => setDeleting(true), 1200)
      else if (deleting && char > 0) setChar((c) => c - 1)
      else { setDeleting(false); setIdx((i) => (i + 1) % TYPE_WORDS.length) }
    }, speed)
    return () => clearTimeout(t)
  }, [char, deleting, idx])
  return (
    <span className="text-[#C8FF00]">
      {TYPE_WORDS[idx].slice(0, char)}
      <span className="animate-pulse2">|</span>
    </span>
  )
}

function Particle({ x, y, size, delay, duration }: { x: number; y: number; size: number; delay: number; duration: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-[#C8FF00] pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, opacity: 0 }}
      animate={{ y: [-20, -80], opacity: [0, 0.6, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeOut' }}
    />
  )
}

function HexRing({ size, opacity, duration, reverse }: { size: number; opacity: number; duration: number; reverse?: boolean }) {
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 border border-[#C8FF00] rounded-full"
      style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, opacity, transform: 'rotateX(72deg)' }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    />
  )
}

function ScanLine() {
  return (
    <motion.div
      className="absolute left-0 right-0 h-px pointer-events-none z-20"
      style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(200,255,0,0.4) 40%, rgba(200,255,0,0.8) 50%, rgba(200,255,0,0.4) 60%, transparent 100%)' }}
      initial={{ top: '0%' }}
      animate={{ top: ['0%', '100%'] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
    />
  )
}

function WireframeShield() {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none" style={{ perspective: '800px' }}>
      <HexRing size={520} opacity={0.06} duration={28} />
      <HexRing size={380} opacity={0.1} duration={20} reverse />
      <HexRing size={260} opacity={0.14} duration={14} />
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        animate={{ rotateY: [0, 15, 0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 -m-8 rounded-full bg-[#C8FF00]/10 blur-3xl" />
        <svg width="120" height="140" viewBox="0 0 120 140" fill="none">
          <motion.path d="M60 8L12 28V72C12 98 33 120 60 132C87 120 108 98 108 72V28L60 8Z" stroke="#C8FF00" strokeWidth="1.5" fill="none" animate={{ opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 3, repeat: Infinity }} />
          <motion.path d="M60 22L26 38V72C26 90 41 106 60 116C79 106 94 90 94 72V38L60 22Z" stroke="#C8FF00" strokeWidth="0.8" fill="rgba(200,255,0,0.04)" animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }} />
          <motion.path d="M42 70L54 82L78 58" stroke="#C8FF00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 1, 0] }} transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }} />
          <line x1="12" y1="28" x2="2" y2="18" stroke="#C8FF00" strokeWidth="0.5" opacity="0.4" />
          <line x1="2" y1="18" x2="2" y2="8" stroke="#C8FF00" strokeWidth="0.5" opacity="0.4" />
          <line x1="108" y1="28" x2="118" y2="18" stroke="#C8FF00" strokeWidth="0.5" opacity="0.4" />
          <line x1="118" y1="18" x2="118" y2="8" stroke="#C8FF00" strokeWidth="0.5" opacity="0.4" />
        </svg>
      </motion.div>
    </div>
  )
}

const CODE_SNIPPETS = [
  '// ✓ FIXED: SQL injection prevented',
  'const token = jwt.sign(payload, secret)',
  'if (!UUID_REGEX.test(id)) throw new Error()',
  '// ✓ FIXED: Input validated',
  'await sanitize(userInput)',
  'try { ... } catch (err) { logger.error(err) }',
  '// ✓ FIXED: Error handling added',
  'const hash = await bcrypt.hash(password, 12)',
  'Authorization: Bearer ${token}',
  '// ✓ FIXED: Hardcoded secret removed',
]

function FloatingCode() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {CODE_SNIPPETS.map((snippet, i) => (
        <motion.div
          key={i}
          className="absolute font-mono text-[11px] whitespace-nowrap"
          style={{ left: `${5 + (i % 5) * 19}%`, color: snippet.includes('FIXED') ? 'rgba(200,255,0,0.2)' : 'rgba(255,255,255,0.05)' }}
          initial={{ top: '110%', opacity: 0 }}
          animate={{ top: '-10%', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 12 + i * 1.5, delay: i * 2.2, repeat: Infinity, ease: 'linear' }}
        >
          {snippet}
        </motion.div>
      ))}
    </div>
  )
}

function GridFloor() {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none overflow-hidden" style={{ perspective: '300px', perspectiveOrigin: '50% 100%' }}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(200,255,0,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,255,0,0.07) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          transform: 'rotateX(60deg)',
          transformOrigin: '50% 100%',
          maskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
        }}
      />
    </div>
  )
}

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  x: 5 + (i * 5.5) % 90,
  y: 20 + (i * 3.7) % 55,
  size: 1 + (i % 3) * 0.8,
  delay: (i * 0.8) % 7,
  duration: 5 + (i % 4) * 1.5,
}))

export function Hero() {
  const router = useRouter()
  const goToAudit = () => router.push('/audit')

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#050505]">
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(to right,rgba(255,255,255,0.025) 1px,transparent 1px), linear-gradient(to bottom,rgba(255,255,255,0.025) 1px,transparent 1px)',
        backgroundSize: '50px 50px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 60%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 60%, transparent 100%)',
      }} />
      <FloatingCode />
      <WireframeShield />
      <GridFloor />
      <ScanLine />
      {PARTICLES.map((p, i) => <Particle key={i} {...p} />)}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#C8FF00]/[0.06] rounded-full blur-[120px] pointer-events-none animate-glow-pulse" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[300px] bg-red-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-7 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-[11px] font-bold uppercase tracking-[2px] text-neutral-400 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00] animate-pulse2" />
          AI Code Discernment Engine — v2.4.1
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[44px] sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white leading-[0.95] max-w-4xl">
          Your AI Code Is <TypeWriter />
          <br />
          <span className="text-white/40 italic font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>We Fix That.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm md:text-base text-neutral-400 max-w-lg leading-relaxed font-light">
          Paste your AI-generated code. Get a ruthless security audit, optimized refactor,
          and gamified Discernment Scorecard — in seconds. Stop shipping hidden bugs.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-6 flex-wrap justify-center pt-2">
          <Button variant="primary" size="lg" icon={<ArrowRight size={16} />} onClick={goToAudit}>Run Free Audit</Button>
          <div className="flex items-center gap-3 text-sm text-neutral-500">
            <div className="flex -space-x-2">
              {['JD','AS','MR','PK'].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-neutral-800 border-2 border-[#050505] flex items-center justify-center text-[10px] font-semibold text-neutral-300">{i}</div>
              ))}
            </div>
            <span><strong className="text-white">2,400+</strong> audits run this week</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="w-full max-w-4xl mt-4">
          <div className="bg-[#0d0d0d]/90 border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.6)] backdrop-blur-sm">
            <div className="flex items-center justify-between px-4 py-3 bg-[#111] border-b border-white/5">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[11px] text-neutral-500 font-mono">discern_audit.js — CodeDiscern</span>
              <span className="flex items-center gap-1.5 text-[10px] text-[#C8FF00] uppercase tracking-[2px] bg-[#C8FF00]/5 border border-[#C8FF00]/15 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00] animate-pulse2" />Live Analysis
              </span>
            </div>
            <div className="grid md:grid-cols-2">
              <div className="p-5 border-b md:border-b-0 md:border-r border-white/5 bg-red-500/[0.03]">
                <div className="text-[10px] font-bold uppercase tracking-[2px] text-[#ff5f57] mb-3 font-mono">⚠ Original</div>
                <pre className="font-mono text-[11px] text-neutral-500 leading-7 whitespace-pre-wrap">{`// ❌ No input validation\nasync function fetchUser(id) {\n  const res = await fetch(\n    '/api/user/' + id  // SQLi risk\n  );\n  return res.json(); // No error handling\n}`}</pre>
              </div>
              <div className="p-5 bg-[#C8FF00]/[0.03]">
                <div className="text-[10px] font-bold uppercase tracking-[2px] text-[#C8FF00] mb-3 font-mono">✓ Refactored</div>
                <pre className="font-mono text-[11px] text-[#C8FF00] leading-7 whitespace-pre-wrap">{`// ✓ FIXED: Validated + typed\nasync function fetchUser(\n  id: string\n): Promise<User | null> {\n  if (!UUID_REGEX.test(id))\n    throw new ValidationError();\n  return api.get(\`/users/\${id}\`);\n}`}</pre>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.button onClick={goToAudit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-neutral-500 hover:text-white transition-colors mt-2">
          Try it live <ArrowUpRight size={12} />
        </motion.button>
      </div>
    </section>
  )
}
