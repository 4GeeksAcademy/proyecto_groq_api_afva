import { MessageAvatar } from './MessageAvatar'

export function LoadingIndicator() {
  return (
    <div className="flex items-center gap-3" role="status" aria-live="polite">
      <MessageAvatar role="assistant" />
      <div className="flex items-center gap-3 rounded-xl rounded-tl-sm border border-border bg-card px-4 py-3">
        <span className="flex gap-1" aria-hidden="true">
          <span className="size-1.5 animate-bounce rounded-full bg-brand [animation-delay:-0.3s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-brand [animation-delay:-0.15s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-brand" />
        </span>
        <span className="text-sm text-muted-foreground">Generando respuesta...</span>
      </div>
    </div>
  )
}
