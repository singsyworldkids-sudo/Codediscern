'use client'
import { motion } from 'framer-motion'
import { TiltCard } from '@/components/ui/TiltCard'
import type { ComplexityMetrics } from '@/types'

function MetricBar({
  label, value, max, color, suffix = '',
}: {
  label: string; value: number; max: number; color: string; suffix?: string
}) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-[11px] uppercase tracking-widest text-neutral-500">{label}</span>
        <span className="text-[13px] font-mono font-bold" style={{ color }}>
          {value}{suffix}
        </span>
      </div>
      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          className="h-full rounded-full"
          style={{ background: color, boxShadow: `0 0 8px ${color}60` }}
        />
      </div>
    </div>
  )
}

function Badge({ label, value, good }: { label: string; value: string; good: boolean }) {
  return (
    <div className={`flex flex-col items-center px-3 py-2 rounded-xl border ${
      good ? 'border-[#C8FF00]/20 bg-[#C8FF00]/[0.05]' : 'border-red-500/20 bg-red-500/[0.05]'
    }`}>
      <span className="text-[10px] uppercase tracking-widest text-neutral-500 mb-0.5">{label}</span>
      <span className={`text-[12px] font-bold font-mono ${good ? 'text-[#C8FF00]' : 'text-red-400'}`}>{value}</span>
    </div>
  )
}

function complexityColor(v: number, thresholds: [number, number]) {
  if (v <= thresholds[0]) return '#C8FF00'
  if (v <= thresholds[1]) return '#febc2e'
  return '#ff5f57'
}

export function ComplexityCard({ metrics }: { metrics: ComplexityMetrics }) {
  const miColor = metrics.maintainability_index >= 70 ? '#C8FF00'
    : metrics.maintainability_index >= 40 ? '#febc2e' : '#ff5f57'

  const cycColor = complexityColor(metrics.cyclomatic_complexity, [10, 20])
  const cogColor = complexityColor(metrics.cognitive_complexity, [15, 30])

  return (
    <TiltCard>
      <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-7 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#C8FF00]/[0.04] rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between mb-6 relative z-10">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[3px] text-[#C8FF00] mb-1">
              Complexity Analysis
            </div>
            <h3 className="text-lg font-bold text-white">Code Metrics</h3>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold font-mono" style={{ color: miColor }}>
              {metrics.maintainability_index}
              <span className="text-base text-neutral-600">/100</span>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-neutral-500">Maintainability</div>
          </div>
        </div>

        <div className="flex flex-col gap-4 relative z-10 mb-5">
          <MetricBar
            label="Cyclomatic Complexity"
            value={metrics.cyclomatic_complexity}
            max={30}
            color={cycColor}
          />
          <MetricBar
            label="Cognitive Complexity"
            value={metrics.cognitive_complexity}
            max={50}
            color={cogColor}
          />
          <MetricBar
            label="Maintainability Index"
            value={metrics.maintainability_index}
            max={100}
            color={miColor}
            suffix="/100"
          />
        </div>

        <div className="grid grid-cols-4 gap-2 relative z-10">
          <Badge
            label="LOC"
            value={String(metrics.lines_of_code)}
            good={metrics.lines_of_code < 200}
          />
          <Badge
            label="Duplication"
            value={metrics.duplication_risk}
            good={metrics.duplication_risk === 'none' || metrics.duplication_risk === 'low'}
          />
          <Badge
            label="Test Coverage"
            value={metrics.test_coverage_estimate}
            good={metrics.test_coverage_estimate === 'medium' || metrics.test_coverage_estimate === 'high'}
          />
          <Badge
            label="Complexity"
            value={metrics.cyclomatic_complexity <= 10 ? 'Low' : metrics.cyclomatic_complexity <= 20 ? 'Med' : 'High'}
            good={metrics.cyclomatic_complexity <= 10}
          />
        </div>

        {/* Inline explainers */}
        <div className="mt-4 pt-4 border-t border-white/5 relative z-10">
          <p className="text-[11px] text-neutral-600 leading-relaxed">
            <strong className="text-neutral-500">Cyclomatic:</strong> {metrics.cyclomatic_complexity <= 10 ? 'Simple, easy to test' : metrics.cyclomatic_complexity <= 20 ? 'Moderate — consider splitting into smaller functions' : 'High — very hard to test and maintain, refactor urgently'}
            {' · '}
            <strong className="text-neutral-500">Cognitive:</strong> {metrics.cognitive_complexity <= 15 ? 'Easy to understand' : metrics.cognitive_complexity <= 30 ? 'Getting complex — reduce nesting' : 'Extremely hard to reason about — must simplify'}
          </p>
        </div>
      </div>
    </TiltCard>
  )
}
