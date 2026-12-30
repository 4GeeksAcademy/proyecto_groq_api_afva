import type { ResponseTimePoint } from '@/types/metrics'
import { formatMs } from '@/lib/format'
import { cn } from '@/lib/utils'

export function ResponseTimeChart({ points }: { points: ResponseTimePoint[] }) {
  const max = Math.max(1, ...points.map((p) => p.responseTimeMs))
  const summary = points.map((p) => formatMs(p.responseTimeMs)).join(', ')

  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Tiempo de respuesta · últimas {points.length} peticiones</span>
        <span className="font-mono">máx. {formatMs(max)}</span>
      </figcaption>
      {points.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
          Sin peticiones todavía
        </p>
      ) : (
        <div
          role="img"
          aria-label={`Tiempos de respuesta: ${summary}`}
          className="flex h-20 items-end gap-1 rounded-lg border border-border bg-card p-2"
        >
          {points.map((point, index) => {
            const isLast = index === points.length - 1
            return (
              <span
                key={point.id}
                title={formatMs(point.responseTimeMs)}
                className={cn(
                  'min-w-0 flex-1 rounded-sm transition-[height] duration-500',
                  isLast ? 'bg-primary' : 'bg-primary/35',
                )}
                style={{ height: `${Math.max(6, (point.responseTimeMs / max) * 100)}%` }}
              />
            )
          })}
        </div>
      )}
    </figure>
  )
}
