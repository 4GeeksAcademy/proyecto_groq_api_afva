export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  /** ISO 8601 timestamp */
  timestamp: string
}

export type ChatErrorType = 'connection' | 'authentication' | 'rate_limit' | 'model_unavailable' | 'invalid_request' | 'server_error'

export interface ChatError {
  type: ChatErrorType
  title: string
  message: string
  retryAfterSeconds?: number | null
}
