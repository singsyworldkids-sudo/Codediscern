// Audit types
export interface AuditIssue {
  severity: 'critical' | 'warning' | 'info'
  title: string
  description: string
  line?: number
}

export interface AuditScores {
  security: number
  optimization: number
  reliability: number
}

export interface AuditResult {
  refactored_code: string
  scores: AuditScores
  issues: AuditIssue[]
  summary: string
  language?: string
  audit_id?: string
}

// User types
export interface UserProfile {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  plan: 'free' | 'pro' | 'team'
  audits_used: number
  audits_limit: number
  created_at: string
}

// Audit history
export interface AuditHistory {
  id: string
  user_id: string
  original_code: string
  refactored_code: string
  scores: AuditScores
  issues: AuditIssue[]
  summary: string
  language: string
  created_at: string
}

// Plan types
export interface Plan {
  id: string
  name: string
  price: number
  period: string | null
  audits_per_month: number
  features: string[]
  cta: string
  featured?: boolean
  stripe_price_id?: string
}
