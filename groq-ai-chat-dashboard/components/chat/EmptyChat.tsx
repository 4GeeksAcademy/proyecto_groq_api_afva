import { MessageSquareText, ArrowUpRight } from 'lucide-react'

interface EmptyChatProps {
  prompts: string[]
  onSelectPrompt: (prompt: string) => void
  disabled?: boolean
}

export function EmptyChat({ prompts, onSelectPrompt, disabled }: EmptyChatProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-10 text-center">
      <span className="flex size-12 items-center justify-center rounded-xl border border-brand/30 bg-brand/15 text-brand">
        <MessageSquareText className="size-6" aria-hidden="true" />
      </span>
      <div className="flex max-w-md flex-col gap-2">
        <h2 className="text-balance text-xl font-semibold text-foreground">Bienvenido a Groq AI Chat</h2>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          Conversa con un modelo de lenguaje y observa en tiempo real el consumo de tokens, la ocupación del
          contexto y los límites de la API.
        </p>
      </div>
      <ul className="grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-2" aria-label="Preguntas de ejemplo">
        {prompts.map((prompt) => (
          <li key={prompt}>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onSelectPrompt(prompt)}
              className="group flex h-full w-full items-start justify-between gap-3 rounded-lg border border-border bg-card p-3 text-left text-sm leading-relaxed text-foreground transition-colors hover:border-primary/50 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
            >
              <span>{prompt}</span>
              <ArrowUpRight
                className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
