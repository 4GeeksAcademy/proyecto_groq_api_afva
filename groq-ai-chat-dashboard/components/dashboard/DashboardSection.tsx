import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface DashboardSectionProps {
  id: string
  label: string
  title: string
  description: string
  icon: LucideIcon
  children: ReactNode
}

export function DashboardSection({ id, label, title, description, icon: Icon, children }: DashboardSectionProps) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3 rounded-xl border border-border bg-card/50 p-4">
      <header className="flex items-start gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
          <h3 id={id} className="text-sm font-semibold text-foreground">
            {title}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </header>
      {children}
    </section>
  )
}
