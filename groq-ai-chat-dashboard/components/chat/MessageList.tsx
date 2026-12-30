'use client'

import { useEffect, useRef } from 'react'
import type { ChatError, ChatMessage as ChatMessageType } from '@/types/chat'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { ChatMessage } from './ChatMessage'
import { LoadingIndicator } from './LoadingIndicator'

interface MessageListProps {
  messages: ChatMessageType[]
  isLoading: boolean
  error: ChatError | null
  onDismissError: () => void
}

export function MessageList({ messages, isLoading, error, onDismissError }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages.length, isLoading, error])

  return (
    <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-6 md:px-6">
      <ol className="flex flex-col gap-5" role="log" aria-live="polite" aria-label="Historial de la conversación">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
      </ol>
      {isLoading ? <LoadingIndicator /> : null}
      {error ? <ErrorMessage error={error} onDismiss={onDismissError} /> : null}
      <div ref={endRef} />
    </div>
  )
}
