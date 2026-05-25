import { Baby, ShieldAlert } from 'lucide-react'
import { getFamilyFeedingGuidance } from '../../data/specialFeedingGuidance'
import type { FamilyMember } from '../../domain/types'

export function FeedingGuidancePanel({ members }: { members: FamilyMember[] }) {
  const guidance = getFamilyFeedingGuidance(members)

  if (guidance.length === 0) return null

  return (
    <section className="space-y-3">
      <div className="flex items-start gap-3 rounded-3xl border border-sky-200 bg-sky-50 p-4 text-sky-950">
        <ShieldAlert aria-hidden="true" className="mt-1 shrink-0" size={22} />
        <div>
          <h2 className="text-lg font-black">Cuidados alimentarios detectados</h2>
          <p className="mt-1 text-sm leading-6">
            Son recordatorios educativos. No reemplazan la indicacion de pediatra,
            nutricionista u otro profesional.
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {guidance.map((item) => (
          <article
            className="rounded-3xl border border-white/70 bg-white p-4 shadow-sm"
            key={item.memberId}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-800">
                <Baby aria-hidden="true" size={20} />
              </span>
              <div>
                <h3 className="font-black text-cacao-900">{item.displayName}</h3>
                <p className="text-sm font-semibold text-sky-800">{item.label}</p>
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-stone-700">
              {item.tips.map((tip) => (
                <li className="flex gap-2" key={tip}>
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
