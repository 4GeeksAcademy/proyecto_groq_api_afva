/**
 * Contrato de integración con Groq API.
 * Basado en la especificación oficial del SDK groq-sdk v1.6.0.
 * Endpoint: POST https://api.groq.com/openai/v1/chat/completions
 *
 * Este archivo define exclusivamente los tipos necesarios para la comunicación
 * entre el Route Handler y la API externa. No duplica tipos de chat.ts o metrics.ts.
 */

// ============================================================================
// Tipos de mensaje (formato Groq)
// ============================================================================

/** Rol de un mensaje en el formato de Groq */
export type GroqMessageRole = 'system' | 'user' | 'assistant' | 'tool'

/** Mensaje del sistema */
export interface GroqSystemMessage {
  role: 'system'
  content: string
}

/** Mensaje de usuario */
export interface GroqUserMessage {
  role: 'user'
  content: string
}

/** Mensaje del asistente */
export interface GroqAssistantMessage {
  role: 'assistant'
  content: string
}

/** Mensaje de herramienta */
export interface GroqToolMessage {
  role: 'tool'
  content: string
  tool_call_id: string
}

/** Unión de todos los tipos de mensaje aceptados por Groq */
export type GroqMessage = GroqSystemMessage | GroqUserMessage | GroqAssistantMessage | GroqToolMessage

// ============================================================================
// Petición a Groq API
// ============================================================================

/**
 * Parámetros para el chat completion no-streaming.
 * Solo incluimos los campos que vamos a utilizar.
 */
export interface GroqChatCompletionRequest {
  /** Lista de mensajes que componen la conversación */
  messages: GroqMessage[]

  /** ID del modelo. Ver modelos disponibles en https://console.groq.com/docs/models */
  model: string

  /** Número máximo de tokens de completado */
  max_completion_tokens?: number | null

  /** Temperatura de muestreo (0-2) */
  temperature?: number | null

  /** Top-p (nucleus sampling) */
  top_p?: number | null

  /** Secuencias de parada */
  stop?: string | null | string[]

  /** Semilla para muestreo determinista */
  seed?: number | null

  /** Stream desactivado explícitamente */
  stream?: false | null
}

// ============================================================================
// Groq response types
// ============================================================================

/** Usage statistics returned by Groq */
export interface GroqCompletionUsage {
  /** Tokens de entrada (prompt) */
  prompt_tokens: number
  /** Tokens de salida (completion) */
  completion_tokens: number
  /** Total de tokens */
  total_tokens: number
  /** Tokens leídos de caché (prompt cache hits) */
  prompt_tokens_cached?: number | null
  /** Tiempo de generación en milisegundos */
  completion_time_ms?: number | null
  /** Tiempo de procesamiento del prompt en milisegundos */
  prompt_time_ms?: number | null
  /** Tiempo total de la petición en milisegundos */
  total_time_ms?: number | null
}

/** Elección individual en la respuesta de Groq */
export interface GroqChatCompletionChoice {
  /** Índice de la elección */
  index: number
  /** Mensaje generado */
  message: {
    role: 'assistant'
    content: string | null
  }
  /** Razón de finalización */
  finish_reason: 'stop' | 'length' | 'tool_calls' | 'function_call' | null
}

/** Respuesta completa de Groq API (no-streaming) */
export interface GroqChatCompletionResponse {
  /** ID único de la respuesta */
  id: string
  /** Tipo de objeto */
  object: 'chat.completion'
  /** Timestamp Unix de creación */
  created: number
  /** Modelo utilizado */
  model: string
  /** Elecciones generadas */
  choices: GroqChatCompletionChoice[]
  /** Estadísticas de uso */
  usage?: GroqCompletionUsage | null
  /** Metadatos específicos de Groq */
  x_groq?: {
    /** ID de petición para soporte */
    id: string
  }
}

// ============================================================================
// Groq API error
// ============================================================================

/** Error returned by Groq API */
export interface GroqApiError {
  error: {
    /** Tipo de error */
    type?: string
    /** Mensaje descriptivo */
    message: string
    /** Código de error */
    code?: string | null
  }
}

// ============================================================================
// Normalized response types
// ============================================================================

/**
 * Normalized response from the Route Handler `/api/chat`.
 * The frontend consumes this format, not Groq's directly.
 */
export interface ChatApiResponse {
  /** ID de la respuesta */
  id: string
  /** Contenido generado por el asistente */
  content: string
  /** Modelo utilizado */
  model: string
  /** Estadísticas de uso normalizadas */
  usage: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  } | null
  /** Métricas de rendimiento calculadas en el servidor */
  performance: {
    /** Tiempo total de la petición en ms (incluye red + proceso) */
    totalTimeMs: number
    /** Tokens por segundo (completionTokens / tiempo de generación) */
    tokensPerSecond: number | null
  }
  /**
   * Rate limit information extracted from Groq API response headers.
   * Only present when the response includes rate limit headers.
   * All values are null when the provider did not report them.
   */
  rateLimits?: {
    /** Requests remaining in the current rate limit window */
    requestsRemaining: number | null
    /** Total requests allowed per window */
    requestsLimit: number | null
    /** Seconds until the requests counter resets */
    requestsResetSeconds: number | null
    /** Tokens remaining in the current rate limit window */
    tokensRemaining: number | null
    /** Total tokens allowed per window */
    tokensLimit: number | null
    /** Seconds until the tokens counter resets */
    tokensResetSeconds: number | null
    /** ISO timestamp when these provider quota headers were observed */
    observedAt: string
  }
}

/**
 * Error normalizado del Route Handler.
 * Coincide con ChatError de types/chat.ts pero usa strings para
 * poder transportarse en JSON.
 */
export interface ChatApiErrorResponse {
  error: {
    type: 'connection' | 'authentication' | 'rate_limit' | 'model_unavailable' | 'invalid_request' | 'server_error'
    title: string
    message: string
    /** Seconds recommended by Groq before retrying a HTTP 429, when provided */
    retryAfterSeconds?: number | null
  }
}

// ============================================================================
// End of types/groq.ts
