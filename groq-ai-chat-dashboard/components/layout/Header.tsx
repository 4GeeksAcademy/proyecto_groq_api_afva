import type { ReactNode } from 'react'
import { FlaskConical, Zap } from 'lucide-react'
import { StatusIndicator, type Status } from '@/components/ui/StatusIndicator'

interface HeaderProps {
  connection: { status: Status; label: string }
  demoMode: boolean
  modelSelector: ReactNode
  actions?: ReactNode
}

export function Header({ connection, demoMode, modelSelector, actions }: HeaderProps) {
  return (
    <header className="flex flex-col gap-3 border-b border-border bg-background px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground">
            <Zap className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col leading-tight">
            <h1 className="text-base font-semibold text-foreground">Groq AI Chat</h1>
            <p className="text-xs text-muted-foreground">LLM Observability Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:hidden">{actions}</div>
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
        <div className="flex items-center gap-3">
          <StatusIndicator status={connection.status} label={connection.label} />
          {demoMode ? (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-warning/40 bg-warning/10 px-2 py-1 text-xs font-medium text-warning">
              <FlaskConical className="size-3.5" aria-hidden="true" />
              Demo Mode
            </span>
          ) : null}
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          {modelSelector}
          <div className="hidden items-center gap-2 sm:flex">{actions}</div>
        </div>
      </div>
    </header>
  )
}
