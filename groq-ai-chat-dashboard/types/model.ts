export interface ModelInfo {
  id: string
  name: string
  provider: string
  contextWindow: number | null
  maxOutputTokens: number | null
  /** Reference speed published by Groq (not measured) */
  tokensPerSecond: number | null
}
