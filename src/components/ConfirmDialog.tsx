import { AlertTriangle } from 'lucide-react'
import { Button } from './Button'

type ConfirmDialogProps = {
  title: string
  description: string
  confirmLabel: string
  isOpen: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  isOpen,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end bg-cacao-900/35 p-4 sm:items-center sm:justify-center"
      role="presentation"
    >
      <section
        aria-modal="true"
        className="w-full rounded-2xl bg-white p-5 shadow-2xl sm:max-w-md"
        role="dialog"
      >
        <div className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-700">
            <AlertTriangle aria-hidden="true" size={22} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-cacao-900">{title}</h2>
            <p className="mt-1 text-sm leading-6 text-stone-700">{description}</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button className="w-full" variant="secondary" onClick={onCancel}>
            Cancelar
          </Button>
          <Button className="w-full" variant="danger" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </section>
    </div>
  )
}
