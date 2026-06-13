import { Reveal } from '@/components/ui/Reveal'
import { TiltCard } from '@/components/ui/TiltCard'

const TAGS = ['Security', 'Performance', 'Reliability', 'Best Practices', 'Type Safety']

const LANGS = [
  { name: 'JavaScript', icon: '🟨' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'Python', icon: '🐍' },
  { name: 'Go', icon: '🐹' },
  { name: 'Rust', icon: '🦀' },
  { name: 'Java', icon: '☕' },
  { name: 'PHP', icon: '🐘' },
  { name: 'Ruby', icon: '💎' },
]

export function FeaturesBento() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-14">
            <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">The System</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Built for Developers
              <br />
              <em className="italic font-normal text-white/50" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Who Ship Fast.
              </em>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-4">
          {/* Large card */}
          <Reveal className="md:col-span-2">
            <TiltCard>
            <div className="bg-[#0d0d0d] border border-white/[0.06] rounded-2xl p-8 h-full hover:border-white/[0.12] transition-colors">
              <div className="text-[10px] font-bold uppercase tracking-[3px] text-[#C8FF00] mb-3">Core Engine</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                Ruthless. Precise.
                <br />
                Uncompromising.
              </h3>
              <p className="text-sm text-neutral-500 leading-relaxed mb-5">
                Most linters catch style. CodeDiscern catches the stuff that matters —
                SQL injection vectors, unhandled promise rejections, N+1 queries,
                hardcoded secrets. The things that get you paged at 3am.
              </p>
              <div className="flex flex-wrap gap-2">
                {TAGS.map((t) => (
                  <span key={t} className="px-3 py-1 bg-white/[0.04] border border-white/[0.08] rounded-full text-[11px] text-neutral-400">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            </TiltCard>
          </Reveal>

          {/* Speed */}
          <Reveal delay={0.1}>
            <TiltCard>
            <div className="bg-[#0d0d0d] border border-white/[0.06] rounded-2xl p-8 h-full hover:border-white/[0.12] transition-colors">
              <div className="text-[10px] font-bold uppercase tracking-[3px] text-[#C8FF00] mb-3">Speed</div>
              <div className="text-5xl font-bold font-mono text-white my-2">&lt;8s</div>
              <p className="text-sm text-neutral-500 leading-relaxed">Full audit + refactor. No waiting.</p>
            </div>
            </TiltCard>
          </Reveal>

          {/* Scorecard preview */}
          <Reveal delay={0.15}>
            <TiltCard>
            <div className="bg-[#0d0d0d] border border-white/[0.06] rounded-2xl p-8 h-full hover:border-white/[0.12] transition-colors">
              <div className="text-[10px] font-bold uppercase tracking-[3px] text-[#C8FF00] mb-3">Scorecard</div>
              <div className="flex gap-3 mt-3">
                {[
                  { l: 'SEC', c: '#ff5f57', n: 'Security' },
                  { l: 'OPT', c: '#febc2e', n: 'Optimize' },
                  { l: 'REL', c: '#C8FF00', n: 'Reliable' },
                ].map((s) => (
                  <div key={s.l} className="text-center">
                    <div className="text-xl font-bold font-mono" style={{ color: s.c }}>{s.l}</div>
                    <div className="text-[11px] text-neutral-600 mt-1">{s.n}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-neutral-500 leading-relaxed mt-4">
                Three-axis scoring so you know exactly where to focus.
              </p>
            </div>
            </TiltCard>
          </Reveal>

          {/* Languages */}
          <Reveal delay={0.2} className="md:col-span-2">
            <TiltCard>
            <div className="bg-[#0d0d0d] border border-white/[0.06] rounded-2xl p-8 h-full hover:border-white/[0.12] transition-colors">
              <div className="text-[10px] font-bold uppercase tracking-[3px] text-[#C8FF00] mb-4">Supported Languages</div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
                {LANGS.map((l) => (
                  <div key={l.name} className="flex flex-col items-center">
                    <span className="text-2xl">{l.icon}</span>
                    <span className="text-[11px] text-neutral-500 mt-1.5">{l.name}</span>
                  </div>
                ))}
              </div>
            </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
