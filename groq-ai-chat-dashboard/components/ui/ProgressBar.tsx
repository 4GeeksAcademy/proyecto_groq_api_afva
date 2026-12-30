import { cn } from '@/lib/utils'
import { getUsageLevel } from '@/lib/format'
import type { UsageLevel } from '@/types/metrics'

interface ProgressBarProps {
  /** 0 - 100 */
  value: number
  label: string
  /** When omitted, the tone is derived from usage thresholds (70% / 90%). */
  tone?: UsageLevel | 'primary'
  className?: string
}

const toneClass: Record<UsageLevel | 'primary', string> = {
  primary: 'bg-primary',
  normal: 'bg-success',
  elevated: 'bg-warning',
  critical: 'bg-destructive',
}

export function ProgressBar({ value, label, tone, className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value))
  const resolvedTone = tone ?? getUsageLevel(clamped)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-muted', className)}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-500 ease-out', toneClass[resolvedTone])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
