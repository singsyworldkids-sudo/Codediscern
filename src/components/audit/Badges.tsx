import { cn } from '@/lib/utils'

const LANG_COLORS: Record<string, string> = {
  javascript: '#f7df1e',
  typescript: '#3178c6',
  python: '#3572a5',
  react: '#61dafb',
  go: '#00add8',
  rust: '#dea584',
  java: '#b07219',
  php: '#4f5d95',
  ruby: '#701516',
  other: '#888',
}

const LANG_ICONS: Record<string, string> = {
  javascript: 'JS',
  typescript: 'TS',
  python: 'PY',
  react: 'RX',
  go: 'GO',
  rust: 'RS',
  java: 'JV',
  php: 'PHP',
  ruby: 'RB',
  other: '?',
}

export function LanguageBadge({
  language,
  framework,
  version,
}: {
  language: string
  framework?: string
  version?: string
}) {
  const lang = language?.toLowerCase() || 'other'
  const color = LANG_COLORS[lang] || LANG_COLORS.other
  const abbr = LANG_ICONS[lang] || '?'

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.03]">
      <div
        className="w-6 h-6 rounded-md flex items-center justify-center text-[9px] font-black text-black"
        style={{ background: color }}
      >
        {abbr}
      </div>
      <div className="flex flex-col">
        <span className="text-[12px] font-semibold text-white capitalize">{language}</span>
        {(framework || version) && (
          <span className="text-[10px] text-neutral-500">
            {[framework, version].filter(Boolean).join(' · ')}
          </span>
        )}
      </div>
    </div>
  )
}

export function CWEBadge({ cwe, owasp }: { cwe?: string | null; owasp?: string | null }) {
  if (!cwe && !owasp) return null
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {cwe && (
        <a
          href={`https://cwe.mitre.org/data/definitions/${cwe.replace('CWE-', '')}.html`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors"
        >
          {cwe}
        </a>
      )}
      {owasp && (
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-400">
          {owasp}
        </span>
      )}
    </div>
  )
}

export function CategoryBadge({ category }: { category: string }) {
  const styles: Record<string, string> = {
    security: 'bg-red-500/10 border-red-500/20 text-red-400',
    performance: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
    reliability: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    maintainability: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
  }
  return (
    <span className={cn(
      'text-[9px] font-bold uppercase tracking-[1.5px] px-1.5 py-0.5 rounded-md border',
      styles[category] || styles.reliability
    )}>
      {category}
    </span>
  )
}
