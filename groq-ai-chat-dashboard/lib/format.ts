import type { ChatMessage } from '@/types/chat'
import type { ContextUsage, UsageLevel } from '@/types/metrics'

const numberFormatter = new Intl.NumberFormat('es-ES', {
  // 'always' forces grouping for 4-digit numbers (es-ES omits it by default)
  useGrouping: 'always' as unknown as boolean,
})

const percentFormatter = new Intl.NumberFormat('es-ES', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

export const NOT_AVAILABLE = 'N/D'

export function formatNumber(value: number | null | undefined): string {
  if (value === null || value === undefined) return NOT_AVAILABLE
  return numberFormatter.format(Math.round(value))
}

export function formatPercent(value: number | null | undefined): string {
  if (value === null || value === undefined) return NOT_AVAILABLE
  return `${percentFormatter.format(value)}%`
}

export function formatCompact(value: number): string {
  if (value >= 1000) {
    const k = value / 1024
    return `${Number.isInteger(k) ? k : k.toFixed(1)}K`
  }
  return String(value)
}

export function formatMs(value: number | null | undefined): string {
  if (value === null || value === undefined) return NOT_AVAILABLE
  if (value >= 1000) return `${percentFormatter.format(value / 1000)} s`
  return `${formatNumber(value)} ms`
}

export function formatDuration(seconds: number | null | undefined): string {
  if (seconds === null || seconds === undefined) return NOT_AVAILABLE
  if (seconds < 60) return `${seconds} segundos`
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  if (hours > 0) return minutes > 0 ? `${hours} h ${minutes} min` : `${hours} h`
  const rest = seconds % 60
  return rest > 0 ? `${minutes} min ${rest} s` : `${minutes} min`
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
}

export function getUsageLevel(percentage: number): UsageLevel {
  if (percentage >= 90) return 'critical'
  if (percentage >= 70) return 'elevated'
  return 'normal'
}

export const usageLevelLabel: Record<UsageLevel, string> = {
  normal: 'Normal',
  elevated: 'Elevado',
  critical: 'Crítico',
}

/** Rough estimate (~4 characters per token). Not real token accounting. */
export function estimateTokens(text: string): number {
  return Math.max(1, Math.ceil(text.length / 4))
}

const SYSTEM_PROMPT_TOKENS = 180

/**
 * Estimates the context usage for the current conversation.
 *
 * The estimation considers:
 * - System prompt overhead
 * - Full message history (all messages)
 * - A reserve of output tokens matching the application's configured request cap
 *
 * This is an ESTIMATE, not actual token counts from the API.
 * Real token usage is returned by Groq in the response's `usage` field.
 *
 * The context window represents the capacity for a SINGLE request,
 * NOT cumulative session consumption.
 */
export function estimateContextUsage(
  messages: ChatMessage[],
  contextWindow: number | null,
  outputReserve: number = 2048
): ContextUsage {
  if (contextWindow === null) {
    return { usedTokens: null, maxTokens: null, remainingTokens: null, percentage: null }
  }

  if (messages.length === 0) {
    return {
      usedTokens: 0,
      maxTokens: contextWindow,
      remainingTokens: contextWindow,
      percentage: 0,
    }
  }

  // Estimate tokens for the full history
  const historyTokens = messages.reduce((sum, m) => sum + estimateTokens(m.content), 0)
  const usedTokens = SYSTEM_PROMPT_TOKENS + historyTokens + outputReserve
  const remainingTokens = Math.max(0, contextWindow - usedTokens)

  return {
    usedTokens,
    maxTokens: contextWindow,
    remainingTokens,
    percentage: Math.min(100, (usedTokens / contextWindow) * 100),
  }
}
