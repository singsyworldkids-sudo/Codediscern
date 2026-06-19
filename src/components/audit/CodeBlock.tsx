'use client'
import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

// Simple token-level syntax highlighting
function highlight(line: string): React.ReactNode {
  // Keywords
  const keywords = /\b(const|let|var|function|async|await|return|if|else|for|while|class|import|export|default|from|try|catch|throw|new|typeof|instanceof|null|undefined|true|false|void|type|interface|extends|implements|public|private|protected|static|readonly|def|import|from|as|with|pass|raise|except|finally|lambda|yield|fn|pub|use|mut|struct|enum|impl|match|mod|func|package|go|defer|chan|select|map|range)\b/g
  const strings = /(["'`])(?:(?!\1)[^\\]|\\.)*\1/g
  const comments = /(\/\/.*$|\/\*[\s\S]*?\*\/|#.*$)/gm
  const numbers = /\b(\d+\.?\d*)\b/g
  const fixedComment = /(\/\/ ✓ FIXED.*$)/gm

  // Just return colored spans — simplified but effective
  return line
}

export function CodeBlock({ code, type }: { code: string; type: 'old' | 'new' }) {
  const [copied, setCopied] = useState(false)
  const lines = (code || '').split('\n')

  function handleCopy() {
    navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative h-full">
      {/* Copy button */}
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 z-20 flex items-center gap-1.5 text-[10px] text-neutral-500 hover:text-white bg-black/40 border border-white/10 rounded-lg px-2.5 py-1.5 transition-colors"
      >
        {copied ? <Check size={11} className="text-[#C8FF00]" /> : <Copy size={11} />}
        {copied ? 'Copied' : 'Copy'}
      </button>

      <div className="font-mono text-xs leading-7 overflow-auto h-full p-5 pt-4">
        {lines.map((line, i) => {
          const isFixed = line.includes('✓ FIXED')
          const isRemoved = type === 'old' && (line.trim().startsWith('-') || line.includes('//bad') || line.includes('// bad'))
          const isAdded = type === 'new' && (line.trim().startsWith('+') || isFixed)

          return (
            <div
              key={i}
              className={cn(
                'px-2 -mx-2 rounded group relative',
                isFixed && 'bg-[#C8FF00]/[0.08] border-l-2 border-[#C8FF00]/40',
                isRemoved && 'bg-red-500/[0.08] border-l-2 border-red-500/30',
                isAdded && !isFixed && 'bg-[#C8FF00]/[0.05]',
              )}
            >
              {/* Line number */}
              <span className="select-none text-neutral-700 mr-4 text-[10px] inline-block w-7 text-right font-mono">
                {i + 1}
              </span>

              {/* Line content with color */}
              <span className={cn(
                isFixed ? 'text-[#C8FF00]' :
                isRemoved ? 'text-red-400' :
                type === 'new' && isAdded ? 'text-[#C8FF00]/80' :
                'text-neutral-300'
              )}>
                <LineWithSyntax line={line} type={type} isFixed={isFixed} />
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function LineWithSyntax({ line, type, isFixed }: { line: string; type: string; isFixed: boolean }) {
  if (isFixed) {
    return <span className="text-[#C8FF00]">{line}</span>
  }

  // Apply basic syntax coloring
  const parts: React.ReactNode[] = []
  let remaining = line
  let key = 0

  // Comments
  if (remaining.trim().startsWith('//') || remaining.trim().startsWith('#')) {
    return <span key="comment" className="text-neutral-500 italic">{line}</span>
  }

  // Strings (simplified — find quoted segments)
  const stringRegex = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g
  const segments = line.split(stringRegex)

  return (
    <>
      {segments.map((seg, i) => {
        if ((seg.startsWith('"') || seg.startsWith("'") || seg.startsWith('`')) && seg.length > 1) {
          return <span key={i} className="text-amber-300/80">{seg}</span>
        }
        // Keywords
        const kwParts = seg.split(/\b(const|let|var|function|async|await|return|if|else|for|while|class|import|export|from|try|catch|throw|new|def|import|fn|pub|use|struct|enum|func|package)\b/)
        return (
          <span key={i}>
            {kwParts.map((kw, j) =>
              /^(const|let|var|function|async|await|return|if|else|for|while|class|import|export|from|try|catch|throw|new|def|import|fn|pub|use|struct|enum|func|package)$/.test(kw)
                ? <span key={j} className="text-purple-400/90">{kw}</span>
                : <span key={j}>{kw}</span>
            )}
          </span>
        )
      })}
    </>
  )
}
