import { CheckCircle2, CircleAlert, MinusCircle } from 'lucide-react'
import type { NutritionStatus } from '../domain/types'
import { cn } from '../utils/cn'

const statusMeta: Record<
  NutritionStatus,
  {
    label: string
    className: string
    icon: typeof CheckCircle2
  }
> = {
  suficiente: {
    label: 'Suficiente',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    icon: CheckCircle2,
  },
  reforzar: {
    label: 'Reforzar',
    className: 'border-amber-200 bg-amber-50 text-amber-950',
    icon: CircleAlert,
  },
  reducir: {
    label: 'Moderar',
    className: 'border-rose-200 bg-rose-50 text-rose-950',
    icon: MinusCircle,
  },
}

export function StatusBadge({
  status,
  className,
}: {
  status: NutritionStatus
  className?: string
}) {
  const meta = statusMeta[status]
  const Icon = meta.icon

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold',
        meta.className,
        className,
      )}
    >
      <Icon aria-hidden="true" size={14} />
      {meta.label}
    </span>
  )
}
