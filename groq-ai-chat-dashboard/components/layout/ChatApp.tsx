'use client'

import { useState } from 'react'
import { BarChart3, MessageSquare, PanelRightClose, PanelRightOpen } from 'lucide-react'
import type { Status } from '@/components/ui/StatusIndicator'
import { useGroqChat } from '@/hooks/useGroqChat'
import { ChatPanel } from '@/components/chat/ChatPanel'
import { MetricsDashboard } from '@/components/dashboard/MetricsDashboard'
import { ModelSelector } from '@/components/models/ModelSelector'
import { Header } from './Header'
import { cn } from '@/lib/utils'

type MobileView = 'chat' | 'metrics'

export function ChatApp() {
  const chat = useGroqChat()
  const [mobileView, setMobileView] = useState<MobileView>('chat')
  const [dashboardOpen, setDashboardOpen] = useState(true)

  const connection: { status: Status; label: string } =
    chat.error?.type === 'connection'
      ? { status: 'offline', label: 'API desconectada' }
      : chat.error?.type === 'authentication'
        ? { status: 'warning', label: 'Error de autenticación' }
        : chat.isLoading
          ? { status: 'pending', label: 'Procesando…' }
          : chat.lastRequest.status === 'success'
            ? { status: 'online', label: 'API conectada' }
            : { status: 'pending', label: 'Sin verificar' }

  const ToggleIcon = dashboardOpen ? PanelRightClose : PanelRightOpen

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Header
        connection={connection}
        modelSelector={
          <ModelSelector
            models={chat.models}
            selectedId={chat.model.id}
            onSelect={chat.selectModel}
            disabled={chat.isLoading}
          />
        }
        actions={
          <button
            type="button"
            onClick={() => setDashboardOpen((v) => !v)}
            aria-pressed={dashboardOpen}
            aria-controls="metrics-panel"
            aria-label={dashboardOpen ? 'Ocultar panel de monitorización' : 'Mostrar panel de monitorización'}
            className="hidden size-10 shrink-0 items-center justify-center rounded-lg border border-input bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:flex"
          >
            <ToggleIcon className="size-4" aria-hidden="true" />
          </button>
        }
      />

      <div role="tablist" aria-label="Vista" className="grid grid-cols-2 border-b border-border md:hidden">
        {(
          [
            { id: 'chat', label: 'Conversación', icon: MessageSquare },
            { id: 'metrics', label: 'Monitorización', icon: BarChart3 },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={mobileView === id}
            aria-controls={id === 'chat' ? 'chat-panel' : 'metrics-panel'}
            onClick={() => setMobileView(id)}
            className={cn(
              'flex items-center justify-center gap-2 border-b-2 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
              mobileView === id
                ? 'border-primary font-medium text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      <main className="flex min-h-0 flex-1">
        <section
          id="chat-panel"
          aria-label="Panel de conversación"
          className={cn('min-h-0 min-w-0 flex-1 flex-col', mobileView === 'chat' ? 'flex' : 'hidden', 'md:flex')}
        >
          <ChatPanel
            messages={chat.messages}
            isLoading={chat.isLoading}
            error={chat.error}
            onSend={chat.sendMessage}
            onClear={chat.clearConversation}
            onDismissError={chat.dismissError}
          />
        </section>

        <aside
          id="metrics-panel"
          aria-label="Panel de monitorización"
          className={cn(
            'min-h-0 w-full overflow-y-auto border-border bg-background md:w-[40%] md:border-l lg:w-[35%]',
            mobileView === 'metrics' ? 'block' : 'hidden',
            dashboardOpen ? 'md:block' : 'md:hidden',
          )}
        >
          <MetricsDashboard
            model={chat.model}
            rateLimits={chat.rateLimits}
            rateLimitsUpdatedAt={chat.rateLimitsUpdatedAt}
            context={chat.context}
            sessionUsage={chat.sessionUsage}
            lastRequest={chat.lastRequest}
            responseTimes={chat.responseTimes}
          />
        </aside>
      </main>
    </div>
  )
}
