import type { ModelInfo } from '@/types/model'
import type { ContextUsage, RateLimit, RequestMetrics, ResponseTimePoint, SessionUsage } from '@/types/metrics'
import { ModelMetrics } from './ModelMetrics'
import { PerformanceMetrics } from './PerformanceMetrics'
import { RateLimitMetrics } from './RateLimitMetrics'
import { SessionMetrics } from './SessionMetrics'

interface MetricsDashboardProps {
  model: ModelInfo
  rateLimits: RateLimit[]
  rateLimitsUpdatedAt: string | null
  context: ContextUsage
  sessionUsage: SessionUsage
  lastRequest: RequestMetrics
  responseTimes: ResponseTimePoint[]
}

export function MetricsDashboard({
  model,
  rateLimits,
  rateLimitsUpdatedAt,
  context,
  sessionUsage,
  lastRequest,
  responseTimes,
}: MetricsDashboardProps) {
  return (
    <div className="flex flex-col gap-4 p-4">
      <SessionMetrics usage={sessionUsage} />
      <ModelMetrics model={model} context={context} />
      <RateLimitMetrics limits={rateLimits} updatedAt={rateLimitsUpdatedAt} />
      <PerformanceMetrics lastRequest={lastRequest} responseTimes={responseTimes} />
    </div>
  )
}
