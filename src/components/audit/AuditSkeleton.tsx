'use client'
import { motion } from 'framer-motion'

function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`bg-white/[0.04] rounded-lg overflow-hidden relative ${className}`}
    >
      <motion.div
        className="absolute inset-0 -translate-x-full"
        animate={{ translateX: ['−100%', '100%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)',
        }}
      />
    </div>
  )
}

export function AuditSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col gap-6"
    >
      {/* Scorecard skeleton */}
      <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-8">
        <div className="flex justify-between items-start mb-8 flex-wrap gap-4">
          <div className="flex flex-col gap-3">
            <Skeleton className="h-3 w-36" />
            <Skeleton className="h-7 w-64" />
            <Skeleton className="h-7 w-36" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="w-16 h-16 rounded-full" />
            <div className="flex flex-col gap-2 items-end">
              <Skeleton className="h-12 w-20" />
              <Skeleton className="h-3 w-14" />
            </div>
          </div>
        </div>

        {/* Score rings skeleton */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-7">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <Skeleton className="w-20 h-20 rounded-full" />
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-2.5 w-12" />
            </div>
          ))}
        </div>

        {/* Summary skeleton */}
        <Skeleton className="h-20 w-full mb-5" />

        {/* Issues skeleton */}
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-white/5 mb-2">
            <Skeleton className="h-6 w-16 flex-shrink-0" />
            <div className="flex-1 flex flex-col gap-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>

      {/* Complexity card skeleton */}
      <div className="bg-[#0d0d0d] border border-white/[0.08] rounded-2xl p-7">
        <div className="flex justify-between mb-6">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-6 w-40" />
          </div>
          <Skeleton className="h-10 w-20" />
        </div>
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-2 mb-4">
            <div className="flex justify-between">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-12" />
            </div>
            <Skeleton className="h-1 w-full" />
          </div>
        ))}
      </div>
    </motion.div>
  )
}
