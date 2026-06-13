import Link from 'next/link'
import Image from 'next/image'
import { Github, Twitter } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#030303] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center overflow-hidden">
                <Image src="/logo.png" alt="CodeDiscern" width={36} height={36} className="object-contain" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                Code<span className="text-[#C8FF00]">Discern</span>
              </span>
            </Link>
            <p className="text-sm text-neutral-500 max-w-xs leading-relaxed">
              The AI Discernment Engine for developers who refuse to ship blind.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-[#C8FF00] hover:border-[#C8FF00]/30 transition-colors">
                <Github size={15} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-[#C8FF00] hover:border-[#C8FF00]/30 transition-colors">
                <Twitter size={15} />
              </a>
            </div>
          </div>

          <FooterCol title="Product" links={[
            { href: '/audit', label: 'Live Audit' },
            { href: '/pricing', label: 'Pricing' },
            { href: '/dashboard', label: 'Dashboard' },
            { href: '/docs', label: 'Docs' },
          ]} />
          <FooterCol title="Company" links={[
            { href: '/about', label: 'About' },
            { href: '#', label: 'Blog' },
            { href: '#', label: 'Careers' },
          ]} />
          <FooterCol title="Legal" links={[
            { href: '/privacy', label: 'Privacy' },
            { href: '/terms', label: 'Terms' },
            { href: '/privacy', label: 'Security' },
          ]} />
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-neutral-600 font-mono">
            © 2026 CodeDiscern. All rights reserved.
          </p>
          <p className="text-[11px] text-neutral-600 font-mono">
            Built with Next.js · Supabase · Claude
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-[11px] font-bold uppercase tracking-widest text-white mb-4">{title}</h4>
      <ul className="flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-sm text-neutral-500 hover:text-[#C8FF00] transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
