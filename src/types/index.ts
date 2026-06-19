// ─── Audit Issue ──────────────────────────────────────────────────────────────
export interface AuditIssue {
  severity: 'critical' | 'warning' | 'info'
  category: 'security' | 'performance' | 'reliability' | 'maintainability'
  cwe: string | null
  owasp: string | null
  title: string
  description: string
  impact: string
  fix_hint: string
  line?: number
}

// ─── Complexity Metrics ───────────────────────────────────────────────────────
export interface ComplexityMetrics {
  cyclomatic_complexity: number
  cognitive_complexity: number
  lines_of_code: number
  maintainability_index: number
  duplication_risk: 'none' | 'low' | 'medium' | 'high'
  test_coverage_estimate: 'unknown' | 'low' | 'medium' | 'high'
}

// ─── Scores ───────────────────────────────────────────────────────────────────
export interface AuditScores {
  security: number
  optimization: number
  reliability: number
  maintainability: number
}

// ─── Full Audit Result ────────────────────────────────────────────────────────
export interface AuditResult {
  language: string
  language_version?: string
  framework?: string
  scores: AuditScores
  complexity: ComplexityMetrics
  issues: AuditIssue[]
  refactored_code: string
  summary: string
  recommendation: string
  quick_wins: string[]
  audit_id?: string
}

// ─── Chat ─────────────────────────────────────────────────────────────────────
export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp?: number
}

// ─── User / Auth ──────────────────────────────────────────────────────────────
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

// ─── Audit History ────────────────────────────────────────────────────────────
export interface AuditHistory {
  id: string
  user_id: string
  original_code: string
  refactored_code: string
  scores: AuditScores
  complexity?: ComplexityMetrics
  issues: AuditIssue[]
  summary: string
  language: string
  framework?: string
  created_at: string
}

// ─── Plan ─────────────────────────────────────────────────────────────────────
export interface Plan {
  id: string
  name: string
  price: number
  period: string | null
  audits_per_month: number
  features: string[]
  cta: string
  featured?: boolean
}
