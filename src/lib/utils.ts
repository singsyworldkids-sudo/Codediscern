import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { AuditScores } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getScoreColor(score: number): string {
  if (score >= 70) return '#C8FF00'
  if (score >= 40) return '#febc2e'
  return '#ff5f57'
}

export function getScoreLabel(score: number): string {
  if (score >= 86) return 'Production Grade'
  if (score >= 71) return 'Good'
  if (score >= 51) return 'Moderate Risk'
  if (score >= 26) return 'High Risk'
  return 'Critical Risk'
}

export function getOverallScore(scores: AuditScores): number {
  const { security, optimization, reliability, maintainability } = scores
  // Security weighted more heavily
  return Math.round(
    security * 0.4 +
    optimization * 0.2 +
    reliability * 0.25 +
    (maintainability ?? reliability) * 0.15
  )
}

export function getComplexityLabel(cyclomatic: number): string {
  if (cyclomatic <= 10) return 'Simple'
  if (cyclomatic <= 20) return 'Moderate'
  if (cyclomatic <= 30) return 'Complex'
  return 'Unmaintainable'
}

export function getMaintainabilityLabel(index: number): string {
  if (index >= 80) return 'Highly Maintainable'
  if (index >= 60) return 'Maintainable'
  if (index >= 40) return 'Difficult'
  return 'Unmaintainable'
}

export function detectLanguage(code: string): string {
  const c = code.toLowerCase()
  if (c.includes('import react') || c.includes('jsx') || c.includes('usestate')) return 'react'
  if (c.includes(': string') || c.includes(': number') || c.includes('interface ') || c.includes(': void')) return 'typescript'
  if (c.includes('def ') && c.includes(':') && (c.includes('import ') || c.includes('print('))) return 'python'
  if (c.includes('func ') && c.includes('package ')) return 'go'
  if (c.includes('fn ') && c.includes('->') && c.includes('let mut')) return 'rust'
  if (c.includes('public class') || c.includes('public static void main')) return 'java'
  if (c.includes('<?php') || c.includes('echo ')) return 'php'
  if (c.includes('def ') && c.includes('end') && c.includes('puts ')) return 'ruby'
  return 'javascript'
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatRelativeDate(date: string): string {
  const diff = Date.now() - new Date(date).getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return formatDate(date)
}

export function truncateCode(code: string, lines = 8): string {
  const split = code.split('\n')
  if (split.length <= lines) return code
  return split.slice(0, lines).join('\n') + `\n// ... ${split.length - lines} more lines`
}

export function getSeverityCount(issues: Array<{ severity: string }>) {
  return {
    critical: issues.filter(i => i.severity === 'critical').length,
    warning: issues.filter(i => i.severity === 'warning').length,
    info: issues.filter(i => i.severity === 'info').length,
  }
}

export function hasCriticalIssues(issues: Array<{ severity: string }>): boolean {
  return issues.some(i => i.severity === 'critical')
}

export function getLanguageColor(lang: string): string {
  const colors: Record<string, string> = {
    javascript: '#f7df1e',
    typescript: '#3178c6',
    python: '#3572a5',
    react: '#61dafb',
    go: '#00add8',
    rust: '#dea584',
    java: '#b07219',
    php: '#4f5d95',
    ruby: '#701516',
  }
  return colors[lang?.toLowerCase()] || '#888'
}
