import { User, Zap } from 'lucide-react'
import type { MessageRole } from '@/types/chat'
import { cn } from '@/lib/utils'

export function MessageAvatar({ role }: { role: MessageRole }) {
  const isUser = role === 'user'
  const Icon = isUser ? User : Zap

  return (
    <span
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-lg border',
        isUser ? 'border-primary/30 bg-primary/15 text-primary' : 'border-brand/30 bg-brand/15 text-brand',
      )}
      aria-hidden="true"
    >
      <Icon className="size-4" />
    </span>
  )
}
