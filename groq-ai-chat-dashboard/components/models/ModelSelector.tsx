'use client'

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import type { ModelInfo } from '@/types/model'
import { formatCompact } from '@/lib/format'
import { cn } from '@/lib/utils'

interface ModelSelectorProps {
  models: ModelInfo[]
  selectedId: string
  onSelect: (id: string) => void
  disabled?: boolean
}

export function ModelSelector({ models, selectedId, onSelect, disabled }: ModelSelectorProps) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()
  const selected = models.find((m) => m.id === selectedId) ?? models[0]

  useEffect(() => {
    if (!open) return
    function handlePointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', handlePointer)
    listRef.current?.focus()
    return () => document.removeEventListener('pointerdown', handlePointer)
  }, [open])

  function openList() {
    setActiveIndex(Math.max(0, models.findIndex((m) => m.id === selectedId)))
    setOpen(true)
  }

  function choose(index: number) {
    onSelect(models[index].id)
    setOpen(false)
    buttonRef.current?.focus()
  }

  function handleListKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setActiveIndex((i) => (i + 1) % models.length)
        break
      case 'ArrowUp':
        event.preventDefault()
        setActiveIndex((i) => (i - 1 + models.length) % models.length)
        break
      case 'Home':
        event.preventDefault()
        setActiveIndex(0)
        break
      case 'End':
        event.preventDefault()
        setActiveIndex(models.length - 1)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        choose(activeIndex)
        break
      case 'Escape':
      case 'Tab':
        setOpen(false)
        buttonRef.current?.focus()
        break
    }
  }

  return (
    <div ref={rootRef} className="relative w-full sm:w-72">
      <span id={`${listId}-label`} className="sr-only">
        Modelo de IA
      </span>
      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${listId}-label ${listId}-value`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            openList()
          }
        }}
        className="flex h-10 w-full items-center gap-2 rounded-lg border border-input bg-card px-3 text-left transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
      >
        <span id={`${listId}-value`} className="flex min-w-0 flex-1 flex-col leading-tight">
          <span className="truncate text-sm font-medium text-foreground">{selected.name}</span>
          <span className="truncate font-mono text-[11px] text-muted-foreground">{selected.id}</span>
        </span>
        <ChevronDown
          className={cn('size-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={`${listId}-label`}
          aria-activedescendant={`${listId}-opt-${activeIndex}`}
          onKeyDown={handleListKeyDown}
          className="absolute right-0 z-30 mt-2 flex w-full min-w-72 flex-col gap-1 rounded-xl border border-border bg-popover p-1.5 shadow-2xl outline-none sm:w-96"
        >
          {models.map((model, index) => {
            const isSelected = model.id === selectedId
            return (
              <li
                key={model.id}
                id={`${listId}-opt-${index}`}
                role="option"
                aria-selected={isSelected}
                onClick={() => choose(index)}
                onPointerMove={() => setActiveIndex(index)}
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-lg p-2.5',
                  index === activeIndex && 'bg-muted',
                )}
              >
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="text-sm font-medium text-foreground">{model.name}</span>
                  <code className="truncate font-mono text-[11px] text-muted-foreground">{model.id}</code>
                  <span className="flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground">
                    <span>{model.provider}</span>
                    <span>
                      Contexto <span className="font-mono text-foreground">{model.contextWindow === null ? 'N/D' : formatCompact(model.contextWindow)}</span>
                    </span>
                    <span>
                      Salida <span className="font-mono text-foreground">{model.maxOutputTokens === null ? 'N/D' : formatCompact(model.maxOutputTokens)}</span>
                    </span>
                  </span>
                </div>
                <Check
                  className={cn('mt-0.5 size-4 shrink-0 text-primary', !isSelected && 'invisible')}
                  aria-hidden="true"
                />
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
