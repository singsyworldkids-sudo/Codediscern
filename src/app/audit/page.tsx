import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AuditEngine } from '@/components/audit/AuditEngine'
import { Reveal } from '@/components/ui/Reveal'

export default function AuditPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)] pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 text-center pt-12 pb-2 relative z-10">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">Live Engine</div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Run a Discernment
              <br />
              <em className="italic font-normal text-white/40" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Audit Right Now.
              </em>
            </h1>
          </Reveal>
        </div>
        <AuditEngine hideHeader />
      </main>
      <Footer />
    </>
  )
}
