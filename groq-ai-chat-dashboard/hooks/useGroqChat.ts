'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ChatError, ChatMessage } from '@/types/chat'
import type { RateLimit, RateLimitKey, RequestMetrics, ResponseTimePoint, SessionUsage } from '@/types/metrics'
import type { ChatApiResponse, ChatApiErrorResponse } from '@/types/groq'
import { groqModels, modelAccountLimits, DEFAULT_MODEL_ID } from '@/data/models'
import { estimateContextUsage } from '@/lib/format'

// ============================================================================
// Constants
// ============================================================================

const MAX_CHART_POINTS = 12
const STORAGE_KEY = 'groq-chat-session-v1'

// ============================================================================
// Rate limit helpers
// ============================================================================

/** Creates rate limits for a model from account reference data (docs/groq-config.md). */
function createRateLimitsFromReference(modelId: string): RateLimit[] {
  const ref = modelAccountLimits[modelId]
  const items: RateLimit[] = [
    { key: 'rpm', label: 'Peticiones por minuto', shortLabel: 'RPM', unit: 'peticiones', limit: ref?.rpm ?? null, used: null, resetSeconds: null, source: 'reference', limitSource: 'reference' },
    { key: 'rpd', label: 'Peticiones por día', shortLabel: 'RPD', unit: 'peticiones', limit: ref?.rpd ?? null, used: null, resetSeconds: null, source: 'reference', limitSource: 'reference' },
    { key: 'tpm', label: 'Tokens por minuto', shortLabel: 'TPM', unit: 'tokens', limit: ref?.tpm ?? null, used: null, resetSeconds: null, source: 'reference', limitSource: 'reference' },
    { key: 'tpd', label: 'Tokens por día', shortLabel: 'TPD', unit: 'tokens', limit: ref?.tpd ?? null, used: null, resetSeconds: null, source: 'reference', limitSource: 'reference' },
  ]
  return items
}

/**
 * Updates the rate limits array with values from API response headers.
 * Differentiates between reference limits (from docs) and API-reported limits.
 * API headers use window-based quotas (x-ratelimit-limit-requests = requests per window).
 * The window length is communicated via x-ratelimit-reset-requests (seconds).
 */
function updateRateLimitsFromApi(
  current: RateLimit[],
  rateLimits: NonNullable<ChatApiResponse['rateLimits']>
): RateLimit[] {
  // Match the provider's request window with account RPD and token window with
  // account TPM. RPM and TPD have no corresponding headers and remain unknown.
  const mappings: Array<{
    key: RateLimitKey
    limit: number | null
    remaining: number | null
    resetSeconds: number | null
  }> = [
    { key: 'rpd', limit: rateLimits.requestsLimit, remaining: rateLimits.requestsRemaining, resetSeconds: rateLimits.requestsResetSeconds },
    { key: 'tpm', limit: rateLimits.tokensLimit, remaining: rateLimits.tokensRemaining, resetSeconds: rateLimits.tokensResetSeconds },
  ]

  return current.map((item) => {
    const api = mappings.find((mapping) => mapping.key === item.key)
    if (!api) return item

    const effectiveLimit = api.limit ?? item.limit
    const remaining = api.remaining
    const used = remaining !== null && effectiveLimit !== null
      ? Math.min(effectiveLimit, Math.max(0, effectiveLimit - remaining))
      : null

    return {
      ...item,
      limit: api.limit ?? item.limit,
      remaining,
      used,
      resetSeconds: api.resetSeconds,
      source: api.remaining !== null || api.resetSeconds !== null ? 'api' : item.source,
      limitSource: api.limit !== null ? 'api' : item.limitSource ?? 'reference',
      windowType: 'provider-window',
      observedAt: rateLimits.observedAt,
    }
  })
}

// ============================================================================
// Session persistence schema
// ============================================================================

interface PersistedSession {
  version: 1
  modelId: string
  messages: ChatMessage[]
  usage: SessionUsage
  responseTimes: ResponseTimePoint[]
}

// ============================================================================
// Helpers
// ============================================================================

function createId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function loadSession(): PersistedSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed?.version === 1 && Array.isArray(parsed?.messages)) {
      return parsed as PersistedSession
    }
    return null
  } catch {
    return null
  }
}

function saveSession(session: PersistedSession): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    return true
  } catch {
    return false
  }
}

function clearSession(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage not available â€” nothing to clear
  }
}

// ============================================================================
// Hook
// ============================================================================

export function useGroqChat() {
  // --- State ---
  const [modelId, setModelId] = useState(DEFAULT_MODEL_ID)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<ChatError | null>(null)
  const [sessionUsage, setSessionUsage] = useState<SessionUsage>({
    promptTokens: 0,
    completionTokens: 0,
    totalTokens: 0,
    requestCount: 0,
  })
  const [lastRequest, setLastRequest] = useState<RequestMetrics>({
    responseTimeMs: null,
    tokensPerSecond: null,
    promptTokens: null,
    completionTokens: null,
    totalTokens: null,
    status: 'idle',
  })
  const [responseTimes, setResponseTimes] = useState<ResponseTimePoint[]>([])
  const [rateLimits, setRateLimits] = useState<RateLimit[]>(() => createRateLimitsFromReference(DEFAULT_MODEL_ID))
  const [rateLimitsUpdatedAt, setRateLimitsUpdatedAt] = useState<string | null>(null)

  // Track pending request for cleanup on clear
  const pendingRequestRef = useRef<AbortController | null>(null)
  const sessionIdRef = useRef<string>(createId())
  const restoredRef = useRef(false)

  // --- Restore session on mount ---
  useEffect(() => {
    if (restoredRef.current) return
    restoredRef.current = true

    const saved = loadSession()
    if (saved) {
      setMessages(saved.messages)
      setSessionUsage(saved.usage)
      setResponseTimes(saved.responseTimes)
      // API header snapshots are transient and are never restored as live data.
      if (groqModels.some((m) => m.id === saved.modelId)) {
        setModelId(saved.modelId)
        setRateLimits(createRateLimitsFromReference(saved.modelId))
        setRateLimitsUpdatedAt(null)
      }
    }
  }, [])

  // --- Persist on changes ---
  useEffect(() => {
    if (!restoredRef.current) return
    saveSession({
      version: 1,
      modelId,
      messages,
      usage: sessionUsage,
      responseTimes,
    })
  }, [modelId, messages, sessionUsage, responseTimes])

  // --- Cleanup on unmount ---
  useEffect(() => {
    return () => {
      pendingRequestRef.current?.abort()
    }
  }, [])

  // --- Derived state ---
  const model = groqModels.find((m) => m.id === modelId) ?? groqModels[0]

  // Reserve the app's generation allowance, not the model's maximum capacity.
  const context = useMemo(
    () => estimateContextUsage(messages, model.contextWindow, 2048),
    [messages, model.contextWindow],
  )

  // --- Map API error type to ChatError ---
  function mapApiError(apiError: ChatApiErrorResponse['error']): ChatError {
    return {
      type: apiError.type as ChatError['type'],
      title: apiError.title,
      message: apiError.retryAfterSeconds != null
        ? `${apiError.message} Tiempo recomendado: ${apiError.retryAfterSeconds} s.`
        : apiError.message,
      retryAfterSeconds: apiError.retryAfterSeconds,
    }
  }

  // --- Send message ---
  const sendMessage = useCallback(
    async (text: string) => {
      if (isLoading) return

      const trimmed = text.trim()
      if (trimmed.length === 0) return

      // Cancel any previous pending request
      pendingRequestRef.current?.abort()

      const userMessage: ChatMessage = {
        id: createId(),
        role: 'user',
        content: trimmed,
        timestamp: new Date().toISOString(),
      }

      const updatedMessages = [...messages, userMessage]
      setMessages(updatedMessages)
      setError(null)
      setIsLoading(true)
      setLastRequest((prev) => ({ ...prev, status: 'pending' }))

      const controller = new AbortController()
      pendingRequestRef.current = controller
      const currentSessionId = sessionIdRef.current

      try {
        // Do NOT send maxTokens from model.maxOutputTokens (model capacity).
        // The Route Handler reads GROQ_MAX_TOKENS from env vars as the app's
        // generation limit. The client only overrides it for explicit user input.
        // This differentiates:
        //   - Model capacity (maxOutputTokens): what the model CAN output
        //   - App generation limit (GROQ_MAX_TOKENS): what the app REQUESTS
        //   - Account consumption limits: enforced by Groq API
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: updatedMessages,
            model: modelId,
            // maxTokens intentionally omitted: Route Handler uses GROQ_MAX_TOKENS
          }),
          signal: controller.signal,
        })

        // If session was reset while request was in flight, discard
        if (currentSessionId !== sessionIdRef.current) return

        const data: unknown = await response.json()

        if (currentSessionId !== sessionIdRef.current) return

        if (!response.ok) {
          const errorData = data as ChatApiErrorResponse
          const chatError = mapApiError(
            errorData.error ?? {
              type: 'connection',
              title: 'Error',
              message: `HTTP ${response.status}: ${response.statusText}`,
            },
          )
          setError(chatError)
          setLastRequest({
            responseTimeMs: null,
            tokensPerSecond: null,
            promptTokens: null,
            completionTokens: null,
            totalTokens: null,
            status: 'error',
          })
          setIsLoading(false)
          pendingRequestRef.current = null
          return
        }

        const result = data as ChatApiResponse

        const assistantMessage: ChatMessage = {
          id: createId(),
          role: 'assistant',
          content: result.content,
          timestamp: new Date().toISOString(),
        }

        setMessages((prev) => [...prev, assistantMessage])

        setSessionUsage((prev) => ({
          promptTokens: result.usage?.promptTokens != null
            ? prev.promptTokens + result.usage.promptTokens
            : prev.promptTokens,
          completionTokens: result.usage?.completionTokens != null
            ? prev.completionTokens + result.usage.completionTokens
            : prev.completionTokens,
          totalTokens: result.usage?.totalTokens != null
            ? prev.totalTokens + result.usage.totalTokens
            : prev.totalTokens,
          requestCount: prev.requestCount + 1,
        }))

        // Update rate limits from API headers if available
        if (result.rateLimits) {
          setRateLimits((prev) => updateRateLimitsFromApi(prev, result.rateLimits!))
          setRateLimitsUpdatedAt(result.rateLimits.observedAt)
        }

        setLastRequest({
          responseTimeMs: result.performance.totalTimeMs,
          tokensPerSecond: result.performance.tokensPerSecond,
          promptTokens: result.usage?.promptTokens ?? null,
          completionTokens: result.usage?.completionTokens ?? null,
          totalTokens: result.usage?.totalTokens ?? null,
          status: 'success',
        })

        setResponseTimes((prev) =>
          [...prev, { id: result.id, responseTimeMs: result.performance.totalTimeMs }].slice(-MAX_CHART_POINTS),
        )
      } catch (err) {
        if (currentSessionId !== sessionIdRef.current) return

        // AbortError means we cancelled intentionally (e.g. clear during request)
        if (err instanceof DOMException && err.name === 'AbortError') {
          setIsLoading(false)
          pendingRequestRef.current = null
          return
        }

        setError({
          type: 'connection',
          title: 'Error de conexiÃ³n',
          message:
            'No se ha podido contactar con el servicio. Comprueba tu conexiÃ³n a internet e intÃ©ntalo de nuevo.',
        })
        setLastRequest({
          responseTimeMs: null,
          tokensPerSecond: null,
          promptTokens: null,
          completionTokens: null,
          totalTokens: null,
          status: 'error',
        })
      } finally {
        if (currentSessionId === sessionIdRef.current) {
          setIsLoading(false)
          pendingRequestRef.current = null
        }
      }
    },
    [isLoading, messages, modelId],
  )

  // --- Clear conversation ---
  const clearConversation = useCallback(() => {
    // Cancel any in-flight request
    pendingRequestRef.current?.abort()
    // Bump session ID to invalidate any pending callbacks
    sessionIdRef.current = createId()

    setMessages([])
    setError(null)
    setSessionUsage({
      promptTokens: 0,
      completionTokens: 0,
      totalTokens: 0,
      requestCount: 0,
    })
    setLastRequest({
      responseTimeMs: null,
      tokensPerSecond: null,
      promptTokens: null,
      completionTokens: null,
      totalTokens: null,
      status: 'idle',
    })
    setResponseTimes([])
    setRateLimits(createRateLimitsFromReference(modelId))
    setRateLimitsUpdatedAt(null)
    clearSession()
  }, [modelId])

  // --- Select model (resets rate limits to avoid showing old model quotas) ---
  const selectModel = useCallback((newModelId: string) => {
    setModelId(newModelId)
    // Reset rate limits to the new model's reference limits.
    // API-updated values from the old model are discarded to avoid confusion
    // between different models' quotas.
    setRateLimits(createRateLimitsFromReference(newModelId))
    setRateLimitsUpdatedAt(null)
  }, [])

  // --- Dismiss error ---
  const dismissError = useCallback(() => {
    setError(null)
  }, [])

  return {
    models: groqModels,
    model,
    selectModel,
    messages,
    isLoading,
    error,
    dismissError,
    sendMessage,
    clearConversation,
    sessionUsage,
    lastRequest,
    responseTimes,
    rateLimits,
    rateLimitsUpdatedAt,
    context,
  }
}

