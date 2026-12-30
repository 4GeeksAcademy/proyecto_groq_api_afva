import { ArrowDownToLine, ArrowUpFromLine, Layers, Send, Sigma } from 'lucide-react'
import type { SessionUsage } from '@/types/metrics'
import { formatNumber } from '@/lib/format'
import { MetricCard } from '@/components/ui/MetricCard'
import { DashboardSection } from './DashboardSection'
import { TokenDistributionBar } from './TokenDistributionBar'

export function SessionMetrics({ usage }: { usage: SessionUsage }) {
  return (
    <DashboardSection
      id="session-metrics"
      label="Bloque A"
      title="Consumo acumulado de la sesión"
      description="Suma de todas las peticiones realizadas. No depende de los límites del modelo."
      icon={Sigma}
    >
      <div className="grid grid-cols-2 gap-2">
        <MetricCard label="Prompt Tokens" value={formatNumber(usage.promptTokens)} icon={ArrowUpFromLine} tone="primary" />
        <MetricCard
          label="Completion Tokens"
          value={formatNumber(usage.completionTokens)}
          icon={ArrowDownToLine}
          tone="brand"
        />
        <MetricCard label="Total Tokens" value={formatNumber(usage.totalTokens)} icon={Layers} />
        <MetricCard label="Peticiones" value={formatNumber(usage.requestCount)} icon={Send} />
      </div>
      <TokenDistributionBar promptTokens={usage.promptTokens} completionTokens={usage.completionTokens} />
    </DashboardSection>
  )
}
