import { ShieldCheck } from 'lucide-react'
import { disclaimerText } from '../domain/nutritionRules'

export function EthicalNotice() {
  return (
    <aside className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-left text-sm leading-6 text-emerald-950">
      <div className="flex gap-3">
        <ShieldCheck className="mt-0.5 shrink-0 text-nexo-700" aria-hidden="true" />
        <div>
          <p className="font-bold">{disclaimerText}</p>
          <p className="mt-1">
            No solicita diagnosticos, altura, sexo ni ubicacion exacta. El peso es
            opcional, no se juzga y queda en este dispositivo.
          </p>
        </div>
      </div>
    </aside>
  )
}
