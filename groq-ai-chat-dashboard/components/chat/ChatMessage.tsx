import type { ChatMessage as ChatMessageType } from '@/types/chat'
import { formatTime } from '@/lib/format'
import { cn } from '@/lib/utils'
import { MessageAvatar } from './MessageAvatar'
import { MessageContent } from './MessageContent'

interface ChatMessageProps {
  message: ChatMessageType
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <li className={cn('flex gap-3', isUser && 'flex-row-reverse')}>
      <MessageAvatar role={message.role} />
      <div className={cn('flex min-w-0 max-w-[85%] flex-col gap-1.5', isUser && 'items-end')}>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{isUser ? 'Tú' : 'Asistente IA'}</span>
          <time dateTime={message.timestamp} suppressHydrationWarning>
            {formatTime(message.timestamp)}
          </time>
        </div>
        <div
          className={cn(
            'min-w-0 max-w-full rounded-xl border px-4 py-3',
            isUser
              ? 'rounded-tr-sm border-primary/25 bg-primary/10 text-foreground'
              : 'rounded-tl-sm border-border bg-card text-card-foreground',
          )}
        >
          <MessageContent content={message.content} />
        </div>
      </div>
    </li>
  )
}
