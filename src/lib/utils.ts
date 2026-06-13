import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getScoreColor(score: number): string {
  if (score >= 70) return '#C8FF00'
  if (score >= 40) return '#febc2e'
  return '#ff5f57'
}

export function getScoreLabel(score: number): string {
  if (score >= 80) return 'Production Grade'
  if (score >= 60) return 'Acceptable'
  if (score >= 40) return 'Needs Work'
  if (score >= 20) return 'Dangerous'
  return 'Critical Risk'
}

export function getOverallScore(scores: {
  security: number
  optimization: number
  reliability: number
}): number {
  return Math.round((scores.security + scores.optimization + scores.reliability) / 3)
}

export function detectLanguage(code: string): string {
  if (code.includes('def ') && code.includes(':')) return 'python'
  if (code.includes('func ') && code.includes('go')) return 'go'
  if (code.includes('fn ') && code.includes('->')) return 'rust'
  if (code.includes('interface ') || code.includes(': string')) return 'typescript'
  if (code.includes('import React') || code.includes('jsx')) return 'jsx'
  return 'javascript'
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function truncateCode(code: string, lines = 8): string {
  const split = code.split('\n')
  if (split.length <= lines) return code
  return split.slice(0, lines).join('\n') + `\n// ... ${split.length - lines} more lines`
}
