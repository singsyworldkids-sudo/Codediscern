import { Quote } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { TiltCard } from '@/components/ui/TiltCard'

const TESTIMONIALS = [
  {
    text: 'I pasted a Claude-generated auth function and CodeDiscern flagged an SQL injection that would have been a nightmare in prod. Saved me hours.',
    name: 'Daniel K.',
    role: 'Senior Backend Engineer',
    initials: 'DK',
  },
  {
    text: "The scorecard is addictive. I now run every piece of AI code through it before I even look at it myself. It's like a second senior developer review.",
    name: 'Priya S.',
    role: 'Full-Stack Developer',
    initials: 'PS',
  },
  {
    text: "The refactored output is genuinely better than what I would have written manually. It's not just finding issues — it's teaching you.",
    name: 'Marcus R.',
    role: 'Startup CTO',
    initials: 'MR',
  },
]

export function Testimonials() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">Results</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Developers{' '}
              <em className="italic font-normal text-white/50" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Trust the Engine.
              </em>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <TiltCard>
              <div className="bg-[#0d0d0d] border border-white/[0.06] rounded-2xl p-7 h-full hover:border-[#C8FF00]/15 transition-colors duration-300">
                <Quote size={22} className="text-[#C8FF00] mb-4" />
                <p className="text-sm text-neutral-400 leading-relaxed italic mb-6">{t.text}</p>
                <div className="flex items-center gap-3 pt-5 border-t border-white/5">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[11px] font-semibold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-white">{t.name}</div>
                    <div className="text-[11px] text-neutral-500">{t.role}</div>
                  </div>
                </div>
              </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
