import type { RateLimit } from './metrics'

export interface ModelInfo {
  id: string
  name: string
  provider: string
  contextWindow: number
  maxOutputTokens: number
  /** Simulated generation speed used by demo mode */
  tokensPerSecond: number
  rateLimits: RateLimit[]
}
