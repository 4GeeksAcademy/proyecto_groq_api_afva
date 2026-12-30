'use client'

import { useEffect, useRef } from 'react'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ClearChatDialogProps {
  open: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ClearChatDialog({ open, onConfirm, onCancel }: ClearChatDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      onClose={onCancel}
      aria-labelledby="clear-chat-title"
      aria-describedby="clear-chat-description"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-border bg-popover p-0 text-popover-foreground shadow-2xl"
    >
      <div className="flex flex-col gap-4 p-6">
        <span className="flex size-10 items-center justify-center rounded-lg bg-destructive/15 text-destructive">
          <Trash2 className="size-5" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-2">
          <h2 id="clear-chat-title" className="text-lg font-semibold">
            ¿Borrar la conversación?
          </h2>
          <p id="clear-chat-description" className="text-sm leading-relaxed text-muted-foreground">
            Se eliminará todo el historial de mensajes y se liberará el contexto estimado. El consumo acumulado de
            la sesión se conservará.
          </p>
        </div>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" size="lg" onClick={onCancel} autoFocus>
            Cancelar
          </Button>
          <Button size="lg" onClick={onConfirm} className="bg-destructive text-foreground hover:bg-destructive/85">
            Borrar conversación
          </Button>
        </div>
      </div>
    </dialog>
  )
}
