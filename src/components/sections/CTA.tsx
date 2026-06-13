'use client'
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'

export function CTA() {
  const router = useRouter()
  return (
    <section className="py-28 px-6 bg-[#070707] relative overflow-hidden text-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-[#C8FF00]/[0.06] rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-2xl mx-auto relative z-10 flex flex-col items-center gap-5">
        <Reveal>
          <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-2">Start Now</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-4xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
            Stop Trusting.
            <br />
            <em className="italic font-normal text-white/40" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Start Discerning.
            </em>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-base text-neutral-500 max-w-sm leading-relaxed">
            Every line of AI code you haven&apos;t audited is a liability. Fix that now — free.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <Button
            variant="primary"
            size="lg"
            icon={<ArrowRight size={16} />}
            onClick={() => router.push('/audit')}
          >
            Run Your Free Audit
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
