import { ShoppingBasket } from 'lucide-react'
import { foodGroups } from '../../data/mockFoods'
import type { NutritionEstimate } from '../../domain/types'
import { StatusBadge } from '../../components/StatusBadge'

export function Recommendations({ nutrition }: { nutrition: NutritionEstimate }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-guayaba-500 text-white">
          <ShoppingBasket aria-hidden="true" size={21} />
        </span>
        <div>
          <h2 className="text-xl font-black text-cacao-900">
            Alimentos y alternativas
          </h2>
          <p className="text-sm text-stone-600">
            Opciones comunes para combinar segun presupuesto y temporada.
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {foodGroups.map((group) => (
          <article
            className="rounded-3xl border border-white/70 bg-white p-4 shadow-sm"
            key={group.id}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-black text-cacao-900">{group.label}</h3>
              <StatusBadge status={nutrition.foodGroupStatus[group.id]} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.examples.map((item) => (
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-bold ${group.accent}`}
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-stone-700">
              {group.accessibleAlternatives.map((item) => (
                <li className="flex gap-2" key={item}>
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-nexo-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
