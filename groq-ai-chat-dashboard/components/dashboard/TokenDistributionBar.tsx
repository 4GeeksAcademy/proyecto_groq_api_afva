import { formatNumber, formatPercent } from '@/lib/format'

interface TokenDistributionBarProps {
  promptTokens: number
  completionTokens: number
}

export function TokenDistributionBar({ promptTokens, completionTokens }: TokenDistributionBarProps) {
  const total = promptTokens + completionTokens
  const promptPct = total > 0 ? (promptTokens / total) * 100 : 0
  const completionPct = total > 0 ? 100 - promptPct : 0

  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="text-xs text-muted-foreground">Distribución entrada / salida</figcaption>
      <div
        role="img"
        aria-label={`Entrada ${formatPercent(promptPct)}, salida ${formatPercent(completionPct)}`}
        className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-muted"
      >
        {total > 0 ? (
          <>
            <span className="h-full bg-primary transition-[width] duration-500" style={{ width: `${promptPct}%` }} />
            <span className="h-full bg-brand transition-[width] duration-500" style={{ width: `${completionPct}%` }} />
          </>
        ) : null}
      </div>
      <dl className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-primary" aria-hidden="true" />
          <dt className="text-muted-foreground">Entrada</dt>
          <dd className="font-mono tabular-nums text-foreground">
            {formatNumber(promptTokens)} · {formatPercent(promptPct)}
          </dd>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-brand" aria-hidden="true" />
          <dt className="text-muted-foreground">Salida</dt>
          <dd className="font-mono tabular-nums text-foreground">
            {formatNumber(completionTokens)} · {formatPercent(completionPct)}
          </dd>
        </div>
      </dl>
    </figure>
  )
}
