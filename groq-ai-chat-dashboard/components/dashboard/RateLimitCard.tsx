import { Timer } from 'lucide-react'
import type { RateLimit } from '@/types/metrics'
import { formatDuration, formatNumber, formatPercent, getUsageLevel, NOT_AVAILABLE, usageLevelLabel } from '@/lib/format'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { cn } from '@/lib/utils'

const levelTextClass = {
  normal: 'text-success',
  elevated: 'text-warning',
  critical: 'text-destructive',
}

export function RateLimitCard({ limit }: { limit: RateLimit }) {
  const available = limit.limit !== null && limit.used !== null
  const percentage = available ? Math.min(100, (limit.used! / limit.limit!) * 100) : null
  const remaining = available ? Math.max(0, limit.limit! - limit.used!) : null
  const level = percentage !== null ? getUsageLevel(percentage) : null

  return (
    <article className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3">
      <header className="flex items-center justify-between gap-2">
        <h4 className="text-xs font-medium text-foreground">{limit.label}</h4>
        <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          {limit.shortLabel}
        </span>
      </header>

      <p className="font-mono text-sm tabular-nums text-foreground">
        {formatNumber(limit.used)} <span className="text-muted-foreground">/ {formatNumber(limit.limit)}</span>{' '}
        <span className="text-xs text-muted-foreground">{limit.unit}</span>
      </p>

      {percentage !== null && level ? (
        <ProgressBar value={percentage} label={`${limit.label}: ${formatPercent(percentage)} utilizado`} />
      ) : (
        <div className="h-2 w-full rounded-full border border-dashed border-border" aria-hidden="true" />
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
        <span className={cn('font-medium', level ? levelTextClass[level] : 'text-muted-foreground')}>
          {percentage !== null && level
            ? `${formatPercent(percentage)} utilizado · ${usageLevelLabel[level]}`
            : `${NOT_AVAILABLE} · sin datos`}
        </span>
        <span className="text-muted-foreground">
          {remaining !== null ? `${formatNumber(remaining)} ${limit.unit} disponibles` : `Disponibles: ${NOT_AVAILABLE}`}
        </span>
      </div>

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Timer className="size-3.5" aria-hidden="true" />
        Reinicio: {formatDuration(limit.resetSeconds)}
      </p>
    </article>
  )
}
