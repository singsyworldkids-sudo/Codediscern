'use client'
import { useState } from 'react'
import { createSupabaseClient } from '@/lib/supabase'
import { Loader2 } from 'lucide-react'

type Provider = 'google' | 'github' | 'gitlab'

const PROVIDERS: { id: Provider; label: string; icon: JSX.Element }[] = [
  {
    id: 'google',
    label: 'Google',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.69-2.26 1.1-3.71 1.1-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.14c-.22-.69-.35-1.42-.35-2.14s.13-1.45.35-2.14V7.02H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.98l3.66-2.84z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.02l3.66 2.84c.87-2.6 3.3-4.48 6.16-4.48z"/>
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  {
    id: 'gitlab',
    label: 'GitLab',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24">
        <path fill="#FC6D26" d="M12 22.5l3.45-10.6H8.55L12 22.5z"/>
        <path fill="#E24329" d="M12 22.5L8.55 11.9H2.85L12 22.5z"/>
        <path fill="#FCA326" d="M2.85 11.9l-1.1 3.4c-.1.3 0 .65.27.85L12 22.5 2.85 11.9z"/>
        <path fill="#E24329" d="M2.85 11.9h5.7L6.2 4.65c-.13-.4-.7-.4-.83 0L2.85 11.9z"/>
        <path fill="#FC6D26" d="M12 22.5l3.45-10.6h5.7L12 22.5z"/>
        <path fill="#FCA326" d="M21.15 11.9l1.1 3.4c.1.3 0 .65-.27.85L12 22.5l9.15-10.6z"/>
        <path fill="#E24329" d="M21.15 11.9h-5.7l2.35-7.25c.13-.4.7-.4.83 0l2.52 7.25z"/>
      </svg>
    ),
  },
]

export function SocialAuthButtons() {
  const [loadingProvider, setLoadingProvider] = useState<Provider | null>(null)
  const supabase = createSupabaseClient()

  async function handleOAuth(provider: Provider) {
    setLoadingProvider(provider)
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) {
      console.error(error)
      setLoadingProvider(null)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-2">
        {PROVIDERS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => handleOAuth(p.id)}
            disabled={loadingProvider !== null}
            className="flex items-center justify-center gap-2 h-11 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/20 transition-all disabled:opacity-50"
            title={`Continue with ${p.label}`}
          >
            {loadingProvider === p.id ? (
              <Loader2 size={16} className="animate-spin text-neutral-400" />
            ) : (
              p.icon
            )}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-[11px] uppercase tracking-widest text-neutral-600">or continue with email</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>
    </div>
  )
}
