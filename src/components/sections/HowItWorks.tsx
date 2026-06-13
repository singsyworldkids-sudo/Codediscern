import { Reveal } from '@/components/ui/Reveal'
import { ClipboardList, Zap, Target } from 'lucide-react'

const STEPS = [
  {
    icon: ClipboardList,
    title: 'Paste Your Code',
    body: 'Drop any AI-generated snippet — JavaScript, Python, TypeScript, Go, or more. No setup. No extensions.',
  },
  {
    icon: Zap,
    title: 'Run the Audit',
    body: 'Hit Run Discernment Audit. Our engine rips through every line: security flaws, performance killers, reliability gaps.',
  },
  {
    icon: Target,
    title: 'Get Your Scorecard',
    body: 'Side-by-side diff view shows original vs. refactored. Scorecard breaks down Security, Optimization, and Reliability scores.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">The Process</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Three Steps to
              <br />
              <em className="italic font-normal text-white/50" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Code Clarity.
              </em>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {STEPS.map((s, i) => (
            <Reveal key={i} delay={i * 0.15}>
              <div className="bg-[#0d0d0d] border border-white/[0.06] rounded-2xl p-8 hover:border-[#C8FF00]/20 transition-colors duration-300 h-full hover-lift">
                <div className="text-xs font-mono text-neutral-700 mb-4 tracking-widest">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="w-11 h-11 rounded-xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center mb-5">
                  <s.icon size={20} className="text-[#C8FF00]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
