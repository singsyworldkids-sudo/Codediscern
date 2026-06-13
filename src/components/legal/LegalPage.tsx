import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { heading: string; body: string }[] }) {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6 min-h-screen">
        <div className="max-w-2xl mx-auto">
          <Reveal>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2">{title}</h1>
            <p className="text-sm text-neutral-600 mb-10">Last updated: {updated}</p>
          </Reveal>
          <div className="flex flex-col gap-8">
            {sections.map((s, i) => (
              <Reveal key={i} delay={i * 0.03}>
                <div>
                  <h2 className="text-lg font-bold text-white mb-2">{s.heading}</h2>
                  <p className="text-sm text-neutral-500 leading-relaxed">{s.body}</p>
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
