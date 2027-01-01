import { Cpu } from 'lucide-react'
import type { ModelInfo } from '@/types/model'
import type { ContextUsage } from '@/types/metrics'
import { formatNumber, formatPercent, getUsageLevel, usageLevelLabel } from '@/lib/format'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { DashboardSection } from './DashboardSection'

interface ModelMetricsProps {
  model: ModelInfo
  context: ContextUsage
}

export function ModelMetrics({ model, context }: ModelMetricsProps) {
  const level = context.percentage === null ? null : getUsageLevel(context.percentage)

  const rows: { label: string; value: string }[] = [
    { label: 'Proveedor', value: model.provider },
    { label: 'Ventana de contexto', value: model.contextWindow === null ? 'N/D' : `${formatNumber(model.contextWindow)} tokens` },
    { label: 'Máx. tokens de salida', value: model.maxOutputTokens === null ? 'N/D' : `${formatNumber(model.maxOutputTokens)} tokens` },
  ]

  return (
    <DashboardSection
      id="model-metrics"
      label="Bloque B"
      title="Modelo activo y capacidad de contexto"
      description="Tamaño estimado de la conversación que se envía al modelo en cada petición."
      icon={Cpu}
    >
      <div className="flex flex-col gap-0.5 rounded-lg border border-border bg-card p-3">
        <span className="text-sm font-semibold text-foreground">{model.name}</span>
        <code className="break-all font-mono text-xs text-muted-foreground">{model.id}</code>
      </div>

      <dl className="flex flex-col divide-y divide-border text-xs">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 py-2">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="text-right font-mono tabular-nums text-foreground">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs text-muted-foreground">Ocupación estimada del contexto</span>
          <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
            {formatPercent(context.percentage)}
          </span>
        </div>
        {context.percentage === null ? (
          <p className="text-xs text-muted-foreground">Capacidad de contexto no verificada (N/D).</p>
        ) : (
          <ProgressBar value={context.percentage} label="Ocupación estimada de la ventana de contexto" />
        )}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
          <span className="text-muted-foreground">
            Usado:{' '}
            <span className="font-mono tabular-nums text-foreground">{formatNumber(context.usedTokens)}</span>
          </span>
          <span className="text-muted-foreground">
            Restante:{' '}
            <span className="font-mono tabular-nums text-foreground">{formatNumber(context.remainingTokens)}</span>
          </span>
          <span className="text-muted-foreground">
            Nivel: <span className="text-foreground">{level ? usageLevelLabel[level] : 'N/D'}</span>
          </span>
        </div>
      </div>
    </DashboardSection>
  )
}
