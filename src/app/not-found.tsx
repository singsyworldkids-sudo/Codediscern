'use client'
import Link from 'next/link'
import { ShieldAlert, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] relative overflow-hidden px-6">
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_50%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-[#C8FF00]/[0.05] rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center mx-auto mb-6">
          <ShieldAlert size={28} className="text-[#C8FF00]" />
        </div>
        <div className="text-7xl font-extrabold text-white font-mono mb-3">404</div>
        <h1 className="text-2xl font-bold text-white mb-2">Discernment Failed</h1>
        <p className="text-sm text-neutral-500 max-w-sm mx-auto mb-8 leading-relaxed">
          This page doesn&apos;t exist — or it failed the audit. Let&apos;s get you back on track.
        </p>
        <Link href="/">
          <Button variant="primary" size="md" icon={<ArrowLeft size={15} />} iconPosition="left">
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  )
}
