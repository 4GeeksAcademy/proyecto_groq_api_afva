'use client'

import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import type { ChatError, ChatErrorType, ChatMessage } from '@/types/chat'
import { errorOptions, examplePrompts } from '@/data/mockData'
import { Button } from '@/components/ui/button'
import { ChatInput } from './ChatInput'
import { ClearChatDialog } from './ClearChatDialog'
import { EmptyChat } from './EmptyChat'
import { MessageList } from './MessageList'

interface ChatPanelProps {
  messages: ChatMessage[]
  isLoading: boolean
  error: ChatError | null
  onSend: (text: string) => void
  onClear: () => void
  onDismissError: () => void
  onSimulateError: (type: ChatErrorType) => void
}

export function ChatPanel({
  messages,
  isLoading,
  error,
  onSend,
  onClear,
  onDismissError,
  onSimulateError,
}: ChatPanelProps) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const isEmpty = messages.length === 0

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5 md:px-6">
        <div className="flex items-baseline gap-2">
          <h2 className="text-sm font-semibold text-foreground">Conversación</h2>
          <span className="text-xs text-muted-foreground">
            {messages.length} {messages.length === 1 ? 'mensaje' : 'mensajes'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="simulate-error" className="sr-only">
            Simular un error
          </label>
          <select
            id="simulate-error"
            value=""
            disabled={isLoading}
            onChange={(e) => {
              if (e.target.value) onSimulateError(e.target.value as ChatErrorType)
            }}
            className="h-7 rounded-md border border-input bg-card px-2 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50"
          >
            <option value="">Simular error…</option>
            {errorOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setConfirmOpen(true)}
            disabled={isEmpty || isLoading}
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 aria-hidden="true" />
            Borrar conversación
          </Button>
        </div>
      </div>

      {isEmpty && !isLoading ? (
        <div className="flex flex-1 flex-col overflow-y-auto">
          <EmptyChat prompts={examplePrompts} onSelectPrompt={onSend} disabled={isLoading} />
          {error ? (
            <div className="px-4 pb-4 md:px-6">
              <MessageList messages={[]} isLoading={false} error={error} onDismissError={onDismissError} />
            </div>
          ) : null}
        </div>
      ) : (
        <MessageList messages={messages} isLoading={isLoading} error={error} onDismissError={onDismissError} />
      )}

      <ChatInput onSend={onSend} disabled={isLoading} />

      <ClearChatDialog
        open={confirmOpen}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          onClear()
          setConfirmOpen(false)
        }}
      />
    </div>
  )
}
