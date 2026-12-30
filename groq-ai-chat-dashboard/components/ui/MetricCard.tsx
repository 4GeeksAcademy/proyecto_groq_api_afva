import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MetricCardProps {
  label: string
  value: string
  hint?: string
  icon?: LucideIcon
  tone?: 'default' | 'primary' | 'brand' | 'success'
  className?: string
}

const toneClass = {
  default: 'text-muted-foreground',
  primary: 'text-primary',
  brand: 'text-brand',
  success: 'text-success',
}

export function MetricCard({ label, value, hint, icon: Icon, tone = 'default', className }: MetricCardProps) {
  return (
    <div className={cn('flex flex-col gap-1 rounded-lg border border-border bg-card p-3', className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs leading-relaxed text-muted-foreground">{label}</span>
        {Icon ? <Icon className={cn('size-4 shrink-0', toneClass[tone])} aria-hidden="true" /> : null}
      </div>
      <span className="font-mono text-lg font-semibold tabular-nums text-foreground">{value}</span>
      {hint ? <span className="text-xs leading-relaxed text-muted-foreground">{hint}</span> : null}
    </div>
  )
}
