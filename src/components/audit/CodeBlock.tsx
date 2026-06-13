import { cn } from '@/lib/utils'

export function CodeBlock({ code, type }: { code: string; type: 'old' | 'new' }) {
  const lines = (code || '').split('\n')
  return (
    <div className="font-mono text-xs leading-6 overflow-auto h-full p-5">
      {lines.map((l, i) => (
        <div
          key={i}
          className={cn(
            'px-2 -mx-2 rounded whitespace-pre',
            type === 'old' && l.trim().startsWith('-') && 'bg-red-500/10 text-red-400',
            type === 'new' && (l.includes('FIXED') || l.trim().startsWith('+')) && 'bg-[#C8FF00]/[0.08] text-[#C8FF00]',
            !(l.trim().startsWith('-') || l.trim().startsWith('+') || l.includes('FIXED')) && 'text-neutral-300'
          )}
        >
          <span className="select-none text-neutral-600 mr-4 text-[10px] inline-block w-6 text-right">
            {i + 1}
          </span>
          {l}
        </div>
      ))}
    </div>
  )
}
