import type { ReactNode } from 'react'
import { Sprout } from 'lucide-react'

type EmptyStateProps = {
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <section className="rounded-2xl border border-dashed border-cacao-900/20 bg-white/75 p-5 text-left shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-nexo-700">
          <Sprout aria-hidden="true" size={22} />
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-cacao-900">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-stone-700">{description}</p>
          {action && <div className="mt-4">{action}</div>}
        </div>
      </div>
    </section>
  )
}
