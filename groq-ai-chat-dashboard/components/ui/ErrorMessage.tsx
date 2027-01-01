import { AlertTriangle, Clock, KeyRound, Server, ServerOff, WifiOff, X } from 'lucide-react'
import type { ChatError, ChatErrorType } from '@/types/chat'
import { cn } from '@/lib/utils'

interface ErrorMessageProps {
  error: ChatError
  onDismiss?: () => void
  className?: string
}

const iconByType: Record<ChatErrorType, typeof AlertTriangle> = {
  connection: WifiOff,
  authentication: KeyRound,
  rate_limit: Clock,
  model_unavailable: ServerOff,
  invalid_request: AlertTriangle,
  server_error: Server,
}

export function ErrorMessage({ error, onDismiss, className }: ErrorMessageProps) {
  const Icon = iconByType[error.type] ?? AlertTriangle

  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm',
        className,
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="font-medium text-foreground">{error.title}</p>
        <p className="leading-relaxed text-muted-foreground">{error.message}</p>
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Cerrar mensaje de error"
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}
