import { Counter } from '@/components/ui/Counter'
import { Reveal } from '@/components/ui/Reveal'

const STATS = [
  { num: 2400, suffix: '+', label: 'Audits This Week' },
  { num: 847, suffix: '', label: 'Critical Bugs Caught' },
  { num: 94, suffix: '%', label: 'Average Improvement' },
  { num: 8, suffix: 's', label: 'Avg. Audit Time' },
]

export function Stats() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
          {STATS.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="bg-[#0a0a0a] py-9 px-6 text-center">
                <div className="text-4xl font-semibold text-white font-mono">
                  <Counter target={s.num} suffix={s.suffix} />
                </div>
                <div className="text-[11px] text-neutral-500 uppercase tracking-[2px] mt-2">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
