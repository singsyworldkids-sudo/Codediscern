'use client'
import { motion } from 'framer-motion'
import { ClipboardList, Zap, Target, Code2, ShieldCheck, GitBranch, ArrowRight } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

const FLOW = [
  {
    num: '01',
    icon: ClipboardList,
    title: 'Paste Your Code',
    body: 'Drop any AI-generated snippet from ChatGPT, Claude, Copilot, Gemini, or any source — JavaScript, TypeScript, Python, Go, Rust, Java, PHP, Ruby. No setup, no extensions, no account required to try.',
  },
  {
    num: '02',
    icon: Zap,
    title: 'Engine Runs the Audit',
    body: 'CodeDiscern parses your code and runs it through a ruthless multi-pass analysis: security vulnerability scanning, performance profiling, and reliability/error-handling checks — all in under 8 seconds.',
  },
  {
    num: '03',
    icon: Code2,
    title: 'Get a Split-Screen Diff',
    body: 'See your original code side-by-side with a fully refactored, production-ready version. Every fix is commented inline with "// ✓ FIXED:" so you understand exactly what changed and why.',
  },
  {
    num: '04',
    icon: Target,
    title: 'Read the Discernment Scorecard',
    body: 'Three animated score rings — Security, Optimization, Reliability — each from 0-100%. Below them, a prioritized issue list (Critical / Warning / Info) explains every problem in plain English.',
  },
  {
    num: '05',
    icon: ShieldCheck,
    title: 'Copy & Ship with Confidence',
    body: 'One click copies the refactored code to your clipboard. Pro users get full audit history saved to their dashboard so they can track code quality improvements over time.',
  },
]

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Security',
    color: '#ff5f57',
    items: ['SQL Injection', 'XSS Vulnerabilities', 'Hardcoded Secrets', 'Missing Auth Checks', 'Insecure Deserialization'],
  },
  {
    icon: Zap,
    title: 'Optimization',
    color: '#febc2e',
    items: ['N+1 Queries', 'Blocking Sync Calls', 'Memory Leaks', 'Inefficient Loops', 'Redundant Computation'],
  },
  {
    icon: GitBranch,
    title: 'Reliability',
    color: '#C8FF00',
    items: ['Missing Error Handling', 'Race Conditions', 'Null Pointer Risks', 'No Input Validation', 'Type Safety Gaps'],
  },
]

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-10 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)] pointer-events-none" />

        {/* Header */}
        <div className="max-w-3xl mx-auto px-6 text-center mb-20 relative z-10">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">The Process</div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-5">
              From Risky Code
              <br />
              <em className="italic font-normal text-white/40" style={{ fontFamily: "'Instrument Serif', serif" }}>
                to Shippable Code.
              </em>
            </h1>
            <p className="text-neutral-500 text-base leading-relaxed max-w-lg mx-auto">
              CodeDiscern is a 5-step pipeline that turns unverified AI output into
              audited, production-ready code — in seconds, not hours.
            </p>
          </Reveal>
        </div>

        {/* Vertical timeline flow */}
        <div className="max-w-3xl mx-auto px-6 relative z-10 mb-24">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-[#C8FF00]/40 via-white/10 to-transparent" />

            <div className="flex flex-col gap-10">
              {FLOW.map((step, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="flex gap-6 items-start">
                    <div className="relative flex-shrink-0 w-14 h-14 rounded-2xl bg-[#0d0d0d] border border-[#C8FF00]/20 flex items-center justify-center z-10">
                      <step.icon size={22} className="text-[#C8FF00]" />
                    </div>
                    <div className="bg-[#0d0d0d] border border-white/[0.07] rounded-2xl p-6 flex-1 hover:border-white/[0.15] transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[11px] font-mono text-neutral-600 tracking-widest">{step.num}</span>
                        <h3 className="text-lg font-bold text-white">{step.title}</h3>
                      </div>
                      <p className="text-sm text-neutral-500 leading-relaxed">{step.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Three pillars */}
        <div className="max-w-6xl mx-auto px-6 relative z-10 mb-24">
          <Reveal>
            <div className="text-center mb-12">
              <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">What Gets Checked</div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
                The Three Pillars
                <br />
                <em className="italic font-normal text-white/50" style={{ fontFamily: "'Instrument Serif', serif" }}>
                  of Discernment.
                </em>
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            {PILLARS.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="bg-[#0d0d0d] border border-white/[0.07] rounded-2xl p-7 h-full hover:border-white/[0.15] transition-colors">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 border"
                    style={{ background: `${p.color}1A`, borderColor: `${p.color}33` }}
                  >
                    <p.icon size={20} style={{ color: p.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{p.title}</h3>
                  <ul className="flex flex-col gap-2.5">
                    {p.items.map((item) => (
                      <li key={item} className="text-[13px] text-neutral-500 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: p.color }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Reveal>
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="bg-[#0d0d0d] border border-[#C8FF00]/15 rounded-2xl p-10 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-[#C8FF00]/[0.06] rounded-full blur-[100px] pointer-events-none" />
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 relative z-10">
                Ready to see it in action?
              </h3>
              <p className="text-sm text-neutral-500 mb-6 relative z-10">
                Run a free audit on your own code right now — no signup required.
              </p>
              <Link href="/audit" className="relative z-10 inline-block">
                <Button variant="primary" size="lg" icon={<ArrowRight size={16} />}>
                  Try Live Audit
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </>
  )
}
