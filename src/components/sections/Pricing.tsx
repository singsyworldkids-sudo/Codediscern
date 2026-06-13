import { Check } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { TiltCard } from '@/components/ui/TiltCard'
import Link from 'next/link'

export const PLANS = [
  {
    name: 'Starter',
    price: 'Free',
    period: null,
    features: [
      '5 audits/month',
      'Security + Optimization scan',
      'Discernment Scorecard',
      'Copy refactored code',
    ],
    cta: 'Start Free',
    href: '/signup',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: 'mo',
    features: [
      'Unlimited audits',
      'All scan categories',
      'History & diff export',
      'Team sharing',
      'Priority engine',
    ],
    cta: 'Go Pro',
    href: '/signup?plan=pro',
    featured: true,
  },
  {
    name: 'Team',
    price: '$49',
    period: 'mo',
    features: [
      'Everything in Pro',
      '5 team seats',
      'CI/CD integration (coming)',
      'Audit reports PDF',
      'Dedicated support',
    ],
    cta: 'Contact Us',
    href: '/signup?plan=team',
    featured: false,
  },
]

export function Pricing({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="pricing" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {showHeader && (
          <Reveal>
            <div className="text-center mb-14">
              <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">Pricing</div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                One Audit.
                <br />
                <em className="italic font-normal text-white/50" style={{ fontFamily: "'Instrument Serif', serif" }}>
                  Zero Regrets.
                </em>
              </h2>
            </div>
          </Reveal>
        )}

        <div className="grid md:grid-cols-3 gap-4">
          {PLANS.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <TiltCard>
              <div
                className={`relative bg-[#0d0d0d] border rounded-2xl p-8 h-full transition-colors ${
                  p.featured
                    ? 'border-[#C8FF00]/25 bg-[#C8FF00]/[0.02]'
                    : 'border-white/[0.07] hover:border-white/[0.15]'
                }`}
              >
                {p.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C8FF00] text-black text-[10px] font-bold uppercase tracking-[2px] px-3.5 py-1 rounded-full whitespace-nowrap">
                    Most Popular
                  </div>
                )}
                <div className="text-[13px] font-bold uppercase tracking-[2px] text-neutral-400 mb-4">{p.name}</div>
                <div className="mb-6">
                  <span className="text-5xl font-bold font-mono text-white">{p.price}</span>
                  {p.period && <span className="text-sm text-neutral-600">/{p.period}</span>}
                </div>
                <ul className="flex flex-col gap-2.5 mb-7">
                  {p.features.map((f, j) => (
                    <li key={j} className="text-[13px] text-neutral-400 flex items-center gap-2">
                      <Check size={14} className="text-[#C8FF00] flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link href={p.href}>
                  <Button variant={p.featured ? 'primary' : 'secondary'} className="w-full justify-center" size="md">
                    {p.cta}
                  </Button>
                </Link>
              </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
