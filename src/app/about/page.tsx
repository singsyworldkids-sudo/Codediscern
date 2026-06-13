import { ShieldCheck, Target, Users, Rocket } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Security First',
    body: 'We believe every line of code deserves scrutiny before it touches production. No exceptions.',
  },
  {
    icon: Target,
    title: 'Brutal Honesty',
    body: "CodeDiscern doesn't sugarcoat. If your code has a critical flaw, you'll know in plain English.",
  },
  {
    icon: Users,
    title: 'Built for Developers',
    body: 'By developers who got burned by unaudited AI code — built to be the second pair of eyes you need.',
  },
  {
    icon: Rocket,
    title: 'Ship Faster, Safer',
    body: 'Discernment is not a bottleneck. It is the thing that lets you move fast without breaking things.',
  },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6 relative overflow-hidden min-h-screen">
        <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)] pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10 mb-16">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">About Us</div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-5">
              Built Because We
              <br />
              <em className="italic font-normal text-white/40" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Got Burned.
              </em>
            </h1>
            <p className="text-neutral-500 text-base leading-relaxed max-w-xl mx-auto">
              CodeDiscern started as an internal tool after one too many "it works on my
              machine" AI-generated functions made it into production with SQL injection
              vulnerabilities and silent failure modes. We built the auditor we wished
              we'd had — and decided to share it with every developer shipping AI code.
            </p>
          </Reveal>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid sm:grid-cols-2 gap-5">
            {VALUES.map((v, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="bg-[#0d0d0d] border border-white/[0.07] rounded-2xl p-7 h-full hover:border-white/[0.15] transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center mb-5">
                    <v.icon size={20} className="text-[#C8FF00]" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
