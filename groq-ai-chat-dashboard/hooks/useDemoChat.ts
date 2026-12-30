'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ChatError, ChatErrorType, ChatMessage } from '@/types/chat'
import type { RateLimit, RateLimitKey, RequestMetrics, ResponseTimePoint, SessionUsage } from '@/types/metrics'
import {
  mockConversation,
  mockErrors,
  mockLastRequest,
  mockModels,
  mockReplies,
  mockResponseTimes,
  mockSessionUsage,
} from '@/data/mockData'
import { estimateContextUsage, estimateTokens } from '@/lib/format'

const MAX_CHART_POINTS = 12

type LimitDeltas = Record<string, Partial<Record<RateLimitKey, number>>>

function createId() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function randomBetween(min: number, max: number) {
  return Math.round(min + Math.random() * (max - min))
}

/**
 * Local-only simulation of a chat session. Everything here is demo data and
 * will be replaced by the real API integration (Route Handler) later.
 */
export function useDemoChat() {
  const [modelId, setModelId] = useState(mockModels[0].id)
  const [messages, setMessages] = useState<ChatMessage[]>(mockConversation)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<ChatError | null>(null)
  const [sessionUsage, setSessionUsage] = useState<SessionUsage>(mockSessionUsage)
  const [lastRequest, setLastRequest] = useState<RequestMetrics>(mockLastRequest)
  const [responseTimes, setResponseTimes] = useState<ResponseTimePoint[]>(mockResponseTimes)
  const [limitDeltas, setLimitDeltas] = useState<LimitDeltas>({})
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const replyIndexRef = useRef(0)

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  const model = mockModels.find((m) => m.id === modelId) ?? mockModels[0]

  const rateLimits = useMemo<RateLimit[]>(() => {
    const deltas = limitDeltas[model.id] ?? {}
    return model.rateLimits.map((limit) =>
      limit.used === null ? limit : { ...limit, used: limit.used + (deltas[limit.key] ?? 0) },
    )
  }, [model, limitDeltas])

  const context = useMemo(() => estimateContextUsage(messages, model.contextWindow), [messages, model.contextWindow])

  const sendMessage = useCallback(
    (text: string) => {
      if (isLoading) return
      const userMessage: ChatMessage = {
        id: createId(),
        role: 'user',
        content: text,
        timestamp: new Date().toISOString(),
      }
      const history = [...messages, userMessage]
      setMessages(history)
      setError(null)
      setIsLoading(true)
      setLastRequest((prev) => ({ ...prev, status: 'pending' }))

      const reply = mockReplies[replyIndexRef.current % mockReplies.length]
      replyIndexRef.current += 1
      const responseTimeMs = randomBetween(700, 1600)
      const activeModel = model

      timerRef.current = setTimeout(() => {
        const promptTokens = estimateContextUsage(history, activeModel.contextWindow).usedTokens
        const completionTokens = estimateTokens(reply)
        const totalTokens = promptTokens + completionTokens
        const tokensPerSecond = Math.round(activeModel.tokensPerSecond * (0.85 + Math.random() * 0.3))

        setMessages((prev) => [
          ...prev,
          { id: createId(), role: 'assistant', content: reply, timestamp: new Date().toISOString() },
        ])
        setSessionUsage((prev) => ({
          promptTokens: prev.promptTokens + promptTokens,
          completionTokens: prev.completionTokens + completionTokens,
          totalTokens: prev.totalTokens + totalTokens,
          requestCount: prev.requestCount + 1,
        }))
        setLastRequest({ responseTimeMs, tokensPerSecond, promptTokens, completionTokens, totalTokens, status: 'success' })
        setResponseTimes((prev) => [...prev, { id: createId(), responseTimeMs }].slice(-MAX_CHART_POINTS))
        setLimitDeltas((prev) => {
          const current = prev[activeModel.id] ?? {}
          return {
            ...prev,
            [activeModel.id]: {
              tpm: (current.tpm ?? 0) + totalTokens,
              tpd: (current.tpd ?? 0) + totalTokens,
              rpm: (current.rpm ?? 0) + 1,
              rpd: (current.rpd ?? 0) + 1,
            },
          }
        })
        setIsLoading(false)
      }, responseTimeMs)
    },
    [isLoading, messages, model],
  )

  const simulateError = useCallback(
    (type: ChatErrorType) => {
      if (isLoading) return
      setError(null)
      setIsLoading(true)
      setLastRequest((prev) => ({ ...prev, status: 'pending' }))
      timerRef.current = setTimeout(() => {
        setError(mockErrors[type])
        setLastRequest({
          responseTimeMs: null,
          tokensPerSecond: null,
          promptTokens: null,
          completionTokens: null,
          totalTokens: null,
          status: 'error',
        })
        setSessionUsage((prev) => ({ ...prev, requestCount: prev.requestCount + 1 }))
        setIsLoading(false)
      }, 600)
    },
    [isLoading],
  )

  const clearConversation = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return {
    models: mockModels,
    model,
    selectModel: setModelId,
    messages,
    isLoading,
    error,
    dismissError: () => setError(null),
    sendMessage,
    simulateError,
    clearConversation,
    sessionUsage,
    lastRequest,
    responseTimes,
    rateLimits,
    context,
  }
}
