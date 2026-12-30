import { cn } from '@/lib/utils'

export type Status = 'online' | 'offline' | 'warning' | 'pending'

interface StatusIndicatorProps {
  status: Status
  label: string
  className?: string
}

const dotClass: Record<Status, string> = {
  online: 'bg-success',
  offline: 'bg-destructive',
  warning: 'bg-warning',
  pending: 'bg-primary animate-pulse',
}

export function StatusIndicator({ status, label, className }: StatusIndicatorProps) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-xs text-muted-foreground', className)}>
      <span className="relative flex size-2" aria-hidden="true">
        <span className={cn('size-2 rounded-full', dotClass[status])} />
      </span>
      <span>{label}</span>
    </span>
  )
}
