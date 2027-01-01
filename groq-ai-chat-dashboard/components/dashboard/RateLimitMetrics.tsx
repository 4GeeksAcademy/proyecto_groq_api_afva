import { Gauge } from 'lucide-react'
import type { RateLimit } from '@/types/metrics'
import { DashboardSection } from './DashboardSection'
import { RateLimitCard } from './RateLimitCard'

export function RateLimitMetrics({ limits, updatedAt }: { limits: RateLimit[]; updatedAt: string | null }) {
  const hasApiData = limits.some((l) => l.source === 'api')
  return (
    <DashboardSection
      id="rate-limit-metrics"
      label="Bloque C"
      title="Límites y disponibilidad de la API"
      description={
        hasApiData
          ? 'Límites de cuenta por modelo. Restantes de peticiones (RPD) y tokens (TPM) se actualizan con la respuesta de Groq; RPM y TPD permanecen como referencias.'
          : 'Límites de referencia de la cuenta por modelo según docs/groq-config.md. Los restantes se muestran cuando Groq los informa.'
      }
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
      <p className="text-xs text-muted-foreground">
        Cuotas de organización · Última actualización: {updatedAt ? new Date(updatedAt).toLocaleString('es-ES') : 'N/D'}
      </p>
    </DashboardSection>
  )
}
