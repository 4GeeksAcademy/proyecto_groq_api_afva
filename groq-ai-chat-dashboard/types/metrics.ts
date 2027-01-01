export type RateLimitKey = 'tpm' | 'tpd' | 'rpm' | 'rpd' | 'requests-window' | 'tokens-window'

export interface RateLimit {
  key: RateLimitKey
  label: string
  shortLabel: string
  unit: 'tokens' | 'peticiones'
  /** null means the provider did not report this metric (shown as N/D) */
  limit: number | null
  used: number | null
  resetSeconds: number | null
  /** Indicates whether this limit comes from account reference docs or API headers */
  source: 'reference' | 'api'
  /** Origin of the limit value when an API remaining count is overlaid on a reference limit. */
  limitSource?: 'reference' | 'api'
  /** Provider-reported window is not assumed to mean per-minute or per-day. */
  windowType?: 'provider-window'
  /** Remaining value reported for the current provider window, if present. */
  remaining?: number | null
  /** ISO timestamp of the most recent provider observation. */
  observedAt?: string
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
  usedTokens: number | null
  maxTokens: number | null
  remainingTokens: number | null
  percentage: number | null
}

export type UsageLevel = 'normal' | 'elevated' | 'critical'
