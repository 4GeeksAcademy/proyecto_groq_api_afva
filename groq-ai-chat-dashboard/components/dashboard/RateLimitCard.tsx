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
  const isProviderWindow = limit.windowType === 'provider-window'
  const available = limit.limit !== null && limit.used !== null
  const percentage = available ? Math.min(100, (limit.used! / limit.limit!) * 100) : null
  const remaining = isProviderWindow
    ? limit.remaining ?? null
    : limit.remaining ?? (available ? Math.max(0, limit.limit! - limit.used!) : null)
  const level = percentage !== null ? getUsageLevel(percentage) : null
  const limitBadge = limit.limitSource === 'api' ? 'API' : 'Ref.'

  return (
    <article className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3">
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <h4 className="text-xs font-medium text-foreground">{limit.label}</h4>
          <span className={cn(
            'rounded px-1 py-0.5 font-mono text-[9px] uppercase tracking-wider',
            limit.source === 'api'
              ? 'border border-primary/30 bg-primary/5 text-primary'
              : 'border border-border bg-muted text-muted-foreground',
          )}>
            {limitBadge}
          </span>
        </div>
        <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          {limit.shortLabel}
        </span>
      </header>

      <p className="font-mono text-sm tabular-nums text-foreground">
        {remaining !== null
          ? <>{formatNumber(remaining)} <span className="text-xs text-muted-foreground">restantes</span>{limit.limit !== null ? <span className="text-muted-foreground"> / {formatNumber(limit.limit)}</span> : null}</>
          : <><span className="text-xs text-muted-foreground">Límite:</span> {limit.limit !== null ? formatNumber(limit.limit) : NOT_AVAILABLE}</>}{' '}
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
            : (remaining !== null ? 'Cuota restante informada por la API' : `Restantes: ${NOT_AVAILABLE}`)}
        </span>
        <span className="text-muted-foreground">
          {remaining !== null ? `${formatNumber(remaining)} ${limit.unit} disponibles` : `Disponibles: ${NOT_AVAILABLE}`}
        </span>
      </div>

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Timer className="size-3.5" aria-hidden="true" />
        Reinicio: {limit.resetSeconds !== null ? formatDuration(limit.resetSeconds) : NOT_AVAILABLE}
      </p>
    </article>
  )
}
