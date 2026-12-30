import { Gauge } from 'lucide-react'
import type { RateLimit } from '@/types/metrics'
import { DashboardSection } from './DashboardSection'
import { RateLimitCard } from './RateLimitCard'

export function RateLimitMetrics({ limits }: { limits: RateLimit[] }) {
  return (
    <DashboardSection
      id="rate-limit-metrics"
      label="Bloque C"
      title="Límites y disponibilidad de la API"
      description="Valores simulados según el modelo seleccionado. No representan límites reales de Groq."
      icon={Gauge}
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
        {limits.map((limit) => (
          <RateLimitCard key={limit.key} limit={limit} />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="Leyenda de umbrales">
        <li className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-success" aria-hidden="true" />
          {'Normal < 70%'}
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-warning" aria-hidden="true" />
          {'Elevado 70–90%'}
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-destructive" aria-hidden="true" />
          {'Crítico ≥ 90%'}
        </li>
      </ul>
    </DashboardSection>
  )
}
