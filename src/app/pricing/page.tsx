import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Pricing } from '@/components/sections/Pricing'
import { Reveal } from '@/components/ui/Reveal'

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-10 px-6 relative overflow-hidden min-h-screen">
        <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)] pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative z-10 mb-4">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">Pricing</div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-4">
              Simple Pricing.
              <br />
              <em className="italic font-normal text-white/40" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Serious Discernment.
              </em>
            </h1>
            <p className="text-neutral-500 text-base max-w-lg mx-auto leading-relaxed">
              Start free. Upgrade when you're shipping too much AI code to review manually.
            </p>
          </Reveal>
        </div>
        <Pricing showHeader={false} />
      </main>
      <Footer />
    </>
  )
}
