/**
 * Route Handler: POST /api/chat
 *
 * Proxy between frontend and Groq API.
 * - Receives internal format messages (ChatMessage[])
 * - Converts to Groq format
 * - Sends request to Groq API
 * - Normalizes response for frontend
 * - Handles errors securely
 *
 * @see types/groq.ts — Integration contract
 * @see types/chat.ts — Frontend types
 */

import { NextRequest, NextResponse } from 'next/server'
import type { ChatMessage } from '@/types/chat'
import { groqModels } from '@/data/models'
import type {
  GroqChatCompletionRequest,
  GroqChatCompletionResponse,
  GroqApiError,
  ChatApiResponse,
  ChatApiErrorResponse,
} from '@/types/groq'

// ============================================================================
// Configuration
// ============================================================================

/** Maximum wait time for Groq response (30 seconds) */
const GROQ_TIMEOUT_MS = 30_000

/** Maximum request body size (512 KB) */
const MAX_BODY_SIZE = 512 * 1024

/** Fallback model when GROQ_MODEL env var is not set */
const FALLBACK_MODEL = 'qwen/qwen3.8-27b'

/** Fallback temperature when GROQ_TEMPERATURE env var is not set */
const FALLBACK_TEMPERATURE = 0.7

/** Fallback max tokens when GROQ_MAX_TOKENS env var is not set */
const FALLBACK_MAX_TOKENS = 2048

/** Groq API base URL */
const GROQ_API_BASE = 'https://api.groq.com/openai/v1'

/**
 * Reads generation parameters from environment variables with fallbacks.
 * These are the APPLICATION limits, not model capabilities or account limits.
 */
function getGenerationParams(): { temperature: number; maxTokens: number } {
  const tempEnv = process.env.GROQ_TEMPERATURE
  const maxEnv = process.env.GROQ_MAX_TOKENS

  const temperature = tempEnv !== undefined && tempEnv !== ''
    ? (() => {
        const parsed = parseFloat(tempEnv)
        return !isNaN(parsed) && parsed >= 0 && parsed <= 2 ? parsed : FALLBACK_TEMPERATURE
      })()
    : FALLBACK_TEMPERATURE

  const maxTokens = maxEnv !== undefined && maxEnv !== ''
    ? (() => {
    const parsed = Number(maxEnv)
    return Number.isInteger(parsed) && parsed >= 1 && parsed <= 128_000 ? parsed : FALLBACK_MAX_TOKENS
      })()
    : FALLBACK_MAX_TOKENS

  return { temperature, maxTokens }
}

// ============================================================================
// Incoming request types
// ============================================================================

interface ChatRequest {
  messages: ChatMessage[]
  model?: string
  systemPrompt?: string
  temperature?: number
  maxTokens?: number
}

// ============================================================================
// Validation
// ============================================================================

/**
 * Validates the request body.
 * Throws a descriptive error if something is invalid.
 */
function validateRequest(body: unknown): ChatRequest {
  if (!body || typeof body !== 'object') {
    throw new ChatValidationError(
      'invalid_request',
      'Invalid body',
      'The request must contain a valid JSON object.'
    )
  }

  const data = body as Record<string, unknown>

  if (!Array.isArray(data.messages)) {
    throw new ChatValidationError(
      'invalid_request',
      'Invalid messages',
      'The "messages" field must be an array.'
    )
  }

  if (data.messages.length === 0) {
    throw new ChatValidationError(
      'invalid_request',
      'No messages',
      'Must include at least one message.'
    )
  }

  if (data.messages.length > 200) {
    throw new ChatValidationError(
      'invalid_request',
      'Too many messages',
      'Maximum is 200 messages per request.'
    )
  }

  for (const msg of data.messages) {
    if (!msg || typeof msg !== 'object') {
      throw new ChatValidationError(
        'invalid_request',
        'Invalid message',
        'Each message must be an object.'
      )
    }
    const m = msg as Record<string, unknown>
    if (m.role !== 'user' && m.role !== 'assistant') {
      throw new ChatValidationError(
        'invalid_request',
        'Invalid role',
        'Role must be "user" or "assistant".'
      )
    }
    if (typeof m.content !== 'string' || m.content.trim().length === 0) {
      throw new ChatValidationError(
        'invalid_request',
        'Invalid content',
        'Each message must have non-empty "content".'
      )
    }
    if (m.content.length > 32_000) {
      throw new ChatValidationError(
        'invalid_request',
        'Message too long',
        'Each message must be under 32,000 characters.'
      )
    }
  }

  if (data.model !== undefined && typeof data.model !== 'string') {
    throw new ChatValidationError(
      'invalid_request',
      'Invalid model',
      'The "model" field must be a string.'
    )
  }

  if (data.systemPrompt !== undefined) {
    if (typeof data.systemPrompt !== 'string') {
      throw new ChatValidationError(
        'invalid_request',
        'Invalid system prompt',
        'The "systemPrompt" field must be a string.'
      )
    }
    if (data.systemPrompt.length > 16_000) {
      throw new ChatValidationError(
        'invalid_request',
        'System prompt too long',
        'The system prompt must be under 16,000 characters.'
      )
    }
  }

  if (data.temperature !== undefined) {
    if (typeof data.temperature !== 'number' || data.temperature < 0 || data.temperature > 2) {
      throw new ChatValidationError(
        'invalid_request',
        'Invalid temperature',
        'Temperature must be a number between 0 and 2.'
      )
    }
  }

  if (data.maxTokens !== undefined) {
    if (
      typeof data.maxTokens !== 'number' ||
      data.maxTokens < 1 ||
      data.maxTokens > 128_000 ||
      !Number.isInteger(data.maxTokens)
    ) {
      throw new ChatValidationError(
        'invalid_request',
        'Invalid maxTokens',
        'maxTokens must be an integer between 1 and 128,000.'
      )
    }
  }

  return {
    messages: data.messages as ChatMessage[],
    model: typeof data.model === 'string' ? data.model : undefined,
    systemPrompt: typeof data.systemPrompt === 'string' ? data.systemPrompt : undefined,
    temperature: typeof data.temperature === 'number' ? data.temperature : undefined,
    maxTokens: typeof data.maxTokens === 'number' ? data.maxTokens : undefined,
  }
}

// ============================================================================
// Format conversion
// ============================================================================

/**
 * Converts messages from internal format (ChatMessage) to Groq format.
 * Filters empty messages and limits total estimated length.
 */
function toGroqMessages(
  messages: ChatMessage[],
  systemPrompt?: string
): GroqChatCompletionRequest['messages'] {
  const groqMessages: GroqChatCompletionRequest['messages'] = []

  if (systemPrompt && systemPrompt.trim().length > 0) {
    groqMessages.push({ role: 'system', content: systemPrompt.trim() })
  }

  for (const msg of messages) {
    const content = msg.content.trim()
    if (content.length === 0) continue

    if (msg.role === 'user') {
      groqMessages.push({ role: 'user', content })
    } else if (msg.role === 'assistant') {
      groqMessages.push({ role: 'assistant', content })
    }
  }

  const estimatedTokens = groqMessages.reduce((sum, m) => sum + Math.ceil(m.content.length / 4), 0)
  if (estimatedTokens > 120_000) {
    throw new ChatValidationError(
      'invalid_request',
      'Context too large',
      `The full history has approximately ${estimatedTokens.toLocaleString()} estimated tokens. Maximum allowed is 120,000.`
    )
  }

  return groqMessages
}

// ============================================================================
// Groq API call
// ============================================================================

/**
 * Result from a successful Groq API call including response data and headers.
 */
interface GroqApiResult {
  data: GroqChatCompletionResponse
  headers: {
    /** x-ratelimit-remaining-requests */
    requestsRemaining: number | null
    /** x-ratelimit-limit-requests */
    requestsLimit: number | null
    /** x-ratelimit-remaining-tokens */
    tokensRemaining: number | null
    /** x-ratelimit-limit-tokens */
    tokensLimit: number | null
    /** x-ratelimit-reset-requests (seconds until reset) */
    requestsResetSeconds: number | null
    /** x-ratelimit-reset-tokens (seconds until reset) */
    tokensResetSeconds: number | null
    /** retry-after in seconds, when supplied by Groq */
    retryAfterSeconds: number | null
  }
}

/**
 * Parses a numeric header value, returning null for missing/invalid values.
 */
function parseRateHeader(value: string | null): number | null {
  if (!value || !/^\d+$/.test(value.trim())) return null
  const n = Number(value.trim())
  return Number.isSafeInteger(n) ? n : null
}

/** Parses Groq reset values such as "42s", "2m10.5s", or "1h2m3s". */
function parseResetHeader(value: string | null): number | null {
  if (!value) return null
  const normalized = value.trim()
  const numericSeconds = parseRateHeader(normalized)
  if (numericSeconds !== null) return numericSeconds

  const match = normalized.match(/^(?:(\d+(?:\.\d+)?)h)?(?:(\d+(?:\.\d+)?)m)?(?:(\d+(?:\.\d+)?)s)?$/i)
  if (!match || !match[0] || !/[hms]/i.test(normalized)) return null

  const seconds = Number(match[1] ?? 0) * 3600
    + Number(match[2] ?? 0) * 60
    + Number(match[3] ?? 0)
  return Number.isFinite(seconds) && seconds >= 0 ? Math.ceil(seconds) : null
}

/** Parses retry-after as the seconds value documented by Groq for HTTP 429. */
function parseRetryAfterHeader(value: string | null): number | null {
  return parseRateHeader(value)
}

/**
 * Extracts rate limit headers from a Groq API response.
 */
function extractRateHeaders(response: Response): GroqApiResult['headers'] {
  return {
    requestsRemaining: parseRateHeader(response.headers.get('x-ratelimit-remaining-requests')),
    requestsLimit: parseRateHeader(response.headers.get('x-ratelimit-limit-requests')),
    tokensRemaining: parseRateHeader(response.headers.get('x-ratelimit-remaining-tokens')),
    tokensLimit: parseRateHeader(response.headers.get('x-ratelimit-limit-tokens')),
    requestsResetSeconds: parseResetHeader(response.headers.get('x-ratelimit-reset-requests')),
    tokensResetSeconds: parseResetHeader(response.headers.get('x-ratelimit-reset-tokens')),
    retryAfterSeconds: parseRetryAfterHeader(response.headers.get('retry-after')),
  }
}

/**
 * Executes the request to Groq API with timeout.
 * Returns both the parsed body and rate limit headers.
 */
async function callGroqApi(request: GroqChatCompletionRequest): Promise<GroqApiResult> {
  const apiKey = process.env.GROQ_API_KEY

  if (!apiKey || apiKey === 'gsk_xxxxx' || apiKey.trim().length === 0) {
    throw new ChatApiUpstreamError(
      'authentication',
      'API Key not configured',
      'GROQ_API_KEY is not set. Copy .env.example to .env.local and add your Groq API Key.'
    )
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), GROQ_TIMEOUT_MS)

  try {
    const response = await fetch(`${GROQ_API_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(request),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      await handleGroqHttpError(response)
    }

    const headers = extractRateHeaders(response)
    const data: unknown = await response.json()
    validateGroqResponse(data)

    return { data: data as GroqChatCompletionResponse, headers }
  } catch (error) {
    clearTimeout(timeoutId)

    if (error instanceof ChatValidationError || error instanceof ChatApiUpstreamError) {
      throw error
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ChatApiUpstreamError(
        'connection',
        'Timeout',
        'Groq API did not respond within 30 seconds. Please try again.'
      )
    }

    throw new ChatApiUpstreamError(
      'connection',
      'Connection error',
      'Could not connect to Groq API. Check your internet connection.'
    )
  }
}

// ============================================================================
// HTTP error handling
// ============================================================================

/**
 * Processes HTTP errors from Groq API and throws a typed error.
 */
async function handleGroqHttpError(response: Response): Promise<never> {
  let errorBody: GroqApiError | null = null
  try {
    errorBody = (await response.json()) as GroqApiError
  } catch {
    // Ignore parse errors
  }

  const errorMessage = errorBody?.error?.message ?? response.statusText
  switch (response.status) {
    case 401:
      throw new ChatApiUpstreamError(
        'authentication',
        'Invalid API Key',
        'The Groq API Key is not valid. Check GROQ_API_KEY in .env.local.'
      )
    case 403:
      throw new ChatApiUpstreamError(
        'authentication',
        'Access denied',
        'The API Key does not have permission to access this resource.'
      )
    case 429:
      throw new ChatApiUpstreamError(
        'rate_limit',
        'Rate limit reached',
        'You have exceeded the Groq rate limit. Wait before trying again.',
        parseRetryAfterHeader(response.headers.get('retry-after')),
      )
    case 404:
      throw new ChatApiUpstreamError(
        'model_unavailable',
        'Model not found',
        'The requested model is not available. Check the configured model and try again.'
      )
    case 400:
      throw new ChatApiUpstreamError(
        'invalid_request',
        'Invalid request',
        'Groq rejected the request. Check the model and generation settings.'
      )
    case 500:
    case 502:
    case 503:
      throw new ChatApiUpstreamError(
        'connection',
        'Groq server error',
        'Groq API is experiencing temporary issues. Try again later.'
      )
    default:
      throw new ChatApiUpstreamError(
        'connection',
        `HTTP error ${response.status}`,
        `Groq API responded with status ${response.status}. Please try again later.`
      )
  }
}

// ============================================================================
// Response validation
// ============================================================================

/**
 * Validates that the Groq response has the expected structure.
 */
function validateGroqResponse(data: unknown): asserts data is GroqChatCompletionResponse {
  if (!data || typeof data !== 'object') {
    throw new ChatApiUpstreamError(
      'connection',
      'Invalid response',
      'Groq returned an unexpected response.'
    )
  }

  const resp = data as Record<string, unknown>

  if (!resp.id || typeof resp.id !== 'string') {
    throw new ChatApiUpstreamError(
      'connection',
      'Invalid response',
      'Groq response does not contain a valid ID.'
    )
  }

  if (!Array.isArray(resp.choices) || resp.choices.length === 0) {
    throw new ChatApiUpstreamError(
      'connection',
      'No response',
      'Groq did not generate any response.'
    )
  }

  const choice = resp.choices[0] as Record<string, unknown>
  if (!choice.message || typeof choice.message !== 'object') {
    throw new ChatApiUpstreamError(
      'connection',
      'Invalid response',
      'Groq response does not contain a valid message.'
    )
  }

  const message = choice.message as Record<string, unknown>
  if (typeof message.content !== 'string') {
    throw new ChatApiUpstreamError(
      'connection',
      'Empty response',
      'Groq generated an empty response.'
    )
  }

  if (!resp.usage || typeof resp.usage !== 'object') {
    // A valid completion may omit usage. Preserve the answer and report metrics as N/D.
    resp.usage = null
    return
  }

  const usage = resp.usage as Record<string, unknown>
  const usageFields = ['prompt_tokens', 'completion_tokens', 'total_tokens'] as const
  if (!usageFields.every((field) => typeof usage[field] === 'number' && Number.isFinite(usage[field]))) {
    resp.usage = null
  }
}

// ============================================================================
// Response normalization
// ============================================================================

/**
 * Normalizes the Groq response to the internal frontend format.
 */
function normalizeResponse(
  groqResponse: GroqChatCompletionResponse,
  startTime: number,
  rateHeaders?: GroqApiResult['headers']
): ChatApiResponse {
  const endTime = performance.now()
  const totalTimeMs = Math.round(endTime - startTime)
  const usage = groqResponse.usage
  const content = groqResponse.choices[0].message.content ?? ''

  const usageMetrics = usage
    ? {
        promptTokens: usage.prompt_tokens,
        completionTokens: usage.completion_tokens,
        totalTokens: usage.total_tokens,
      }
    : null

  const completionTimeMs = usage?.completion_time_ms ?? totalTimeMs
  const tokensPerSecond = usage && completionTimeMs > 0
    ? Math.round((usage.completion_tokens / completionTimeMs) * 1000)
    : null

  const response: ChatApiResponse = {
    id: groqResponse.id,
    content,
    model: groqResponse.model,
    usage: usageMetrics,
    performance: {
      totalTimeMs,
      tokensPerSecond,
    },
  }

  // Include rate limit headers when available
  if (rateHeaders && (
    rateHeaders.requestsLimit !== null ||
    rateHeaders.requestsRemaining !== null ||
    rateHeaders.requestsResetSeconds !== null ||
    rateHeaders.tokensLimit !== null ||
    rateHeaders.tokensRemaining !== null ||
    rateHeaders.tokensResetSeconds !== null
  )) {
    response.rateLimits = {
      requestsRemaining: rateHeaders.requestsRemaining,
      requestsLimit: rateHeaders.requestsLimit,
      requestsResetSeconds: rateHeaders.requestsResetSeconds,
      tokensRemaining: rateHeaders.tokensRemaining,
      tokensLimit: rateHeaders.tokensLimit,
      tokensResetSeconds: rateHeaders.tokensResetSeconds,
      observedAt: new Date().toISOString(),
    }
  }

  return response
}

// ============================================================================
// Custom error classes
// ============================================================================

/**
 * Request validation error (caught before calling Groq).
 */
class ChatValidationError extends Error {
  constructor(
    public readonly type: ChatApiErrorResponse['error']['type'],
    public readonly title: string,
    message: string
  ) {
    super(message)
    this.name = 'ChatValidationError'
  }
}

/**
 * Groq API or network error.
 */
class ChatApiUpstreamError extends Error {
  constructor(
    public readonly type: ChatApiErrorResponse['error']['type'],
    public readonly title: string,
    message: string,
    public readonly retryAfterSeconds: number | null = null,
  ) {
    super(message)
    this.name = 'ChatApiUpstreamError'
  }
}

// ============================================================================
// POST handler
// ============================================================================

export async function POST(request: NextRequest): Promise<NextResponse> {
  const startTime = performance.now()

  try {
    const contentLength = parseInt(request.headers.get('content-length') ?? '0', 10)
    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json(
        {
          error: {
            type: 'invalid_request',
            title: 'Request too large',
            message: `Maximum body size is ${(MAX_BODY_SIZE / 1024).toFixed(0)} KB.`,
          },
        } satisfies ChatApiErrorResponse,
        { status: 413 }
      )
    }

    const body: unknown = await request.json()
    const validated = validateRequest(body)

    const model = validated.model ?? process.env.GROQ_MODEL ?? FALLBACK_MODEL
    const modelInfo = groqModels.find((item) => item.id === model)
    if (!modelInfo) {
      throw new ChatValidationError('invalid_request', 'Model not allowed', 'The requested model is not in the configured allowlist.')
    }
    const appParams = getGenerationParams()

    // Temperature: client override > env var > fallback
    const temperature = validated.temperature ?? appParams.temperature

    // maxTokens: client override > env var > fallback
    // Note: This is the APPLICATION's generation limit, NOT model.maxOutputTokens
    const maxTokens = validated.maxTokens ?? appParams.maxTokens
    if (modelInfo.maxOutputTokens !== null && maxTokens > modelInfo.maxOutputTokens) {
      throw new ChatValidationError('invalid_request', 'Output limit too high', 'The configured generation limit exceeds this model’s verified output capacity.')
    }

    const groqMessages = toGroqMessages(validated.messages, validated.systemPrompt)

    const groqRequest: GroqChatCompletionRequest = {
      messages: groqMessages,
      model,
      temperature,
      stream: false,
    }

    // Use max_completion_tokens (Groq API field) with the application limit
    groqRequest.max_completion_tokens = maxTokens

    const groqResult = await callGroqApi(groqRequest)
    const normalized = normalizeResponse(groqResult.data, startTime, groqResult.headers)

    return NextResponse.json(normalized, { status: 200 })
  } catch (error) {
    if (error instanceof ChatValidationError) {
      const status = error.type === 'invalid_request' ? 400 : 422
      return NextResponse.json(
        {
          error: {
            type: error.type,
            title: error.title,
            message: error.message,
          },
        } satisfies ChatApiErrorResponse,
        { status }
      )
    }

    if (error instanceof ChatApiUpstreamError) {
      const statusMap: Record<string, number> = {
        authentication: 401,
        rate_limit: 429,
        model_unavailable: 404,
        invalid_request: 400,
        connection: 502,
      }
      const status = statusMap[error.type] ?? 502

      return NextResponse.json(
        {
          error: {
            type: error.type,
            title: error.title,
            message: error.message,
            retryAfterSeconds: error.retryAfterSeconds,
          },
        } satisfies ChatApiErrorResponse,
        {
          status,
          headers: error.type === 'rate_limit' && error.retryAfterSeconds !== null
            ? { 'Retry-After': String(error.retryAfterSeconds) }
            : undefined,
        }
      )
    }

    console.error('[Chat API] Unexpected error:', error)
    return NextResponse.json(
      {
        error: {
          type: 'connection',
          title: 'Internal error',
          message: 'An unexpected error occurred. Please try again.',
        },
      } satisfies ChatApiErrorResponse,
      { status: 500 }
    )
  }
}
