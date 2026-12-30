import { Activity, Clock, Hourglass, Zap } from 'lucide-react'
import type { RequestMetrics, RequestStatus, ResponseTimePoint } from '@/types/metrics'
import { formatMs, formatNumber } from '@/lib/format'
import { MetricCard } from '@/components/ui/MetricCard'
import { StatusIndicator, type Status } from '@/components/ui/StatusIndicator'
import { DashboardSection } from './DashboardSection'
import { ResponseTimeChart } from './ResponseTimeChart'

interface PerformanceMetricsProps {
  lastRequest: RequestMetrics
  responseTimes: ResponseTimePoint[]
}

const statusMap: Record<RequestStatus, { status: Status; label: string }> = {
  idle: { status: 'pending', label: 'Sin peticiones' },
  pending: { status: 'pending', label: 'En curso' },
  success: { status: 'online', label: 'Completada correctamente' },
  error: { status: 'offline', label: 'Error en la petición' },
}

export function PerformanceMetrics({ lastRequest, responseTimes }: PerformanceMetricsProps) {
  const average =
    responseTimes.length > 0
      ? responseTimes.reduce((sum, p) => sum + p.responseTimeMs, 0) / responseTimes.length
      : null
  const status = statusMap[lastRequest.status]

  const tokenRows = [
    { label: 'Tokens de entrada', value: lastRequest.promptTokens },
    { label: 'Tokens de salida', value: lastRequest.completionTokens },
    { label: 'Tokens totales', value: lastRequest.totalTokens },
  ]

  return (
    <DashboardSection
      id="performance-metrics"
      label="Bloque D"
      title="Rendimiento del modelo"
      description="Métricas de la última petición y evolución durante la sesión."
      icon={Activity}
    >
      <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2">
        <span className="text-xs text-muted-foreground">Estado última petición</span>
        <StatusIndicator status={status.status} label={status.label} className="text-foreground" />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <MetricCard label="Última" value={formatMs(lastRequest.responseTimeMs)} icon={Clock} tone="primary" />
        <MetricCard label="Media" value={formatMs(average)} icon={Hourglass} />
        <MetricCard
          label="Tokens/s"
          value={formatNumber(lastRequest.tokensPerSecond)}
          icon={Zap}
          tone="brand"
        />
      </div>

      <dl className="flex flex-col divide-y divide-border text-xs">
        {tokenRows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 py-2">
            <dt className="text-muted-foreground">{row.label} (última)</dt>
            <dd className="font-mono tabular-nums text-foreground">{formatNumber(row.value)}</dd>
          </div>
        ))}
      </dl>

      <ResponseTimeChart points={responseTimes} />
    </DashboardSection>
  )
}
