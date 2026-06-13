'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { LogOut, Loader2, User, Mail, CreditCard, Check, ArrowLeft } from 'lucide-react'
import { createSupabaseClient } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { TiltCard } from '@/components/ui/TiltCard'
import type { UserProfile } from '@/types'

export default function SettingsPage() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const router = useRouter()
  const supabase = createSupabaseClient()

  useEffect(() => {
    async function load() {
      const { data: authData } = await supabase.auth.getUser()
      if (!authData.user) {
        router.push('/login')
        return
      }
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authData.user.id)
        .single()

      const u = profile || {
        id: authData.user.id,
        email: authData.user.email || '',
        plan: 'free',
        audits_used: 0,
        audits_limit: 5,
        created_at: authData.user.created_at,
      }
      setUser(u)
      setFullName(u.full_name || '')
      setLoading(false)
    }
    load()
  }, [router, supabase])

  async function handleSave() {
    if (!user) return
    setSaving(true)
    await supabase.from('profiles').update({ full_name: fullName }).eq('id', user.id)
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505]">
        <Loader2 className="animate-spin text-[#C8FF00]" size={28} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_40%,transparent_100%)] pointer-events-none opacity-60" />
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#C8FF00]/[0.05] rounded-full blur-[140px] pointer-events-none animate-glow-pulse" />

      <nav className="border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm">Dashboard</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center overflow-hidden">
              <Image src="/logo.png" alt="CodeDiscern" width={32} height={32} className="object-contain" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">
              Code<span className="text-[#C8FF00]">Discern</span>
            </span>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-10 relative z-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white mb-1">Settings</h1>
          <p className="text-sm text-neutral-500 mb-8">Manage your account and subscription.</p>
        </motion.div>

        {/* Profile */}
        <TiltCard>
        <div className="bg-[#0d0d0d] border border-white/[0.07] rounded-2xl p-7 mb-6 relative overflow-hidden hover:border-[#C8FF00]/15 transition-colors">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#C8FF00]/[0.04] rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center gap-2 mb-6 relative z-10">
            <User size={16} className="text-[#C8FF00]" />
            <h2 className="text-base font-bold text-white">Profile</h2>
          </div>

          <div className="flex flex-col gap-4 relative z-10">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] uppercase tracking-widest text-neutral-500">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                className="w-full h-12 px-4 bg-white/[0.03] border border-white/10 rounded-xl text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#C8FF00]/40 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] uppercase tracking-widest text-neutral-500">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600" />
                <input
                  type="email"
                  value={user?.email}
                  disabled
                  className="w-full h-12 pl-11 pr-4 bg-white/[0.02] border border-white/5 rounded-xl text-sm text-neutral-500 cursor-not-allowed"
                />
              </div>
            </div>

            <Button variant="primary" size="md" onClick={handleSave} disabled={saving} className="self-start mt-1">
              {saving ? <Loader2 size={15} className="animate-spin" /> : saved ? <><Check size={15} /> Saved</> : 'Save Changes'}
            </Button>
          </div>
        </div>
        </TiltCard>

        {/* Plan */}
        <TiltCard>
        <div className="bg-[#0d0d0d] border border-white/[0.07] rounded-2xl p-7 mb-6 relative overflow-hidden hover:border-[#C8FF00]/15 transition-colors">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#C8FF00]/[0.04] rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center gap-2 mb-6 relative z-10">
            <CreditCard size={16} className="text-[#C8FF00]" />
            <h2 className="text-base font-bold text-white">Subscription</h2>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
            <div>
              <div className="text-2xl font-bold text-white capitalize mb-1">{user?.plan || 'Free'} Plan</div>
              <div className="text-sm text-neutral-500">
                {user?.audits_used ?? 0} / {user?.audits_limit ?? 5} audits used this month
              </div>
              <div className="w-48 h-1.5 bg-white/10 rounded-full overflow-hidden mt-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${Math.min(100, ((user?.audits_used ?? 0) / (user?.audits_limit ?? 5)) * 100)}%`,
                  }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-[#C8FF00] rounded-full shadow-[0_0_10px_rgba(200,255,0,0.5)]"
                />
              </div>
            </div>
            {(user?.plan === 'free' || !user?.plan) && (
              <Link href="/pricing">
                <Button variant="primary" size="md">Upgrade to Pro</Button>
              </Link>
            )}
          </div>
        </div>
        </TiltCard>

        {/* Danger zone */}
        <div className="bg-[#0d0d0d] border border-red-500/15 rounded-2xl p-7">
          <h2 className="text-base font-bold text-white mb-4">Account</h2>
          <Button variant="secondary" size="md" icon={<LogOut size={15} />} onClick={handleLogout}>
            Log Out
          </Button>
        </div>
      </main>
    </div>
  )
}
