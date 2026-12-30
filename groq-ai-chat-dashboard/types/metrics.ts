export type RateLimitKey = 'tpm' | 'tpd' | 'rpm' | 'rpd'

export interface RateLimit {
  key: RateLimitKey
  label: string
  shortLabel: string
  unit: 'tokens' | 'peticiones'
  /** null means the provider did not report this metric (shown as N/D) */
  limit: number | null
  used: number | null
  resetSeconds: number | null
}

/** Cumulative usage for the whole session, independent of model limits. */
export interface SessionUsage {
  promptTokens: number
  completionTokens: number
  totalTokens: number
  requestCount: number
}

export type RequestStatus = 'idle' | 'pending' | 'success' | 'error'

export interface RequestMetrics {
  responseTimeMs: number | null
  tokensPerSecond: number | null
  promptTokens: number | null
  completionTokens: number | null
  totalTokens: number | null
  status: RequestStatus
}

export interface ResponseTimePoint {
  id: string
  responseTimeMs: number
}

/** Estimated size of the conversation sent to the model on each request. */
export interface ContextUsage {
  usedTokens: number
  maxTokens: number
  remainingTokens: number
  percentage: number
}

export type UsageLevel = 'normal' | 'elevated' | 'critical'
