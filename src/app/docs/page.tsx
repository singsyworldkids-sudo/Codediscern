import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Reveal } from '@/components/ui/Reveal'

const SECTIONS = [
  {
    title: 'Getting Started',
    body: 'CodeDiscern analyzes your AI-generated code for security, optimization, and reliability issues. Paste any snippet into the live editor on the homepage and click "Run Discernment Audit".',
  },
  {
    title: 'How Scoring Works',
    body: 'Each audit returns three scores from 0-100: Security (vulnerabilities, injection risks, secrets), Optimization (performance, efficiency), and Reliability (error handling, edge cases). 80+ is production grade, below 40 is critical risk.',
  },
  {
    title: 'Supported Languages',
    body: 'JavaScript, TypeScript, Python, Go, Rust, Java, PHP, and Ruby. The engine auto-detects your language from the submitted code.',
  },
  {
    title: 'API Access (Pro & Team)',
    body: 'POST your code to /api/analyze with { "code": "..." } and receive a JSON audit response with refactored_code, scores, issues, and summary fields.',
    code: `curl -X POST https://codediscern.app/api/analyze \\
  -H "Content-Type: application/json" \\
  -d '{"code": "your code here"}'`,
  },
  {
    title: 'Rate Limits',
    body: 'Free plan: 5 audits/month. Pro: unlimited. Team: unlimited across 5 seats. Max code size per audit is 12,000 characters.',
  },
]

export default function DocsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6 min-h-screen">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-[4px] text-[#C8FF00] mb-3">Documentation</div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-12">
              How CodeDiscern Works.
            </h1>
          </Reveal>

          <div className="flex flex-col gap-6">
            {SECTIONS.map((s, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="bg-[#0d0d0d] border border-white/[0.07] rounded-2xl p-7">
                  <h2 className="text-lg font-bold text-white mb-3">{s.title}</h2>
                  <p className="text-sm text-neutral-400 leading-relaxed">{s.body}</p>
                  {s.code && (
                    <pre className="mt-4 bg-black/40 border border-white/5 rounded-xl p-4 font-mono text-[12px] text-[#C8FF00] overflow-x-auto">
                      {s.code}
                    </pre>
                  )}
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
