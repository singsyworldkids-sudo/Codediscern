import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CodeDiscern — AI Code Discernment Engine',
  description:
    'Paste your AI-generated code. Get a ruthless security audit, optimized refactor, and gamified Discernment Scorecard in seconds.',
  keywords: ['AI code audit', 'code security', 'code review', 'AI coding tools'],
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'CodeDiscern — AI Code Discernment Engine',
    description: 'Stop trusting AI code blindly. Audit it.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#050505] text-[#e5e5e5] antialiased selection:bg-[#C8FF00] selection:text-black">
        <div className="scan-line" />
        {children}
      </body>
    </html>
  )
}
