import { Droplets } from 'lucide-react'
import { foodGroups } from '../../data/mockFoods'
import type { NutritionEstimate } from '../../domain/types'
import { StatusBadge } from '../../components/StatusBadge'

const segmentDegrees = [88, 48, 28, 64, 92, 40]

export function FamilyPlate({ nutrition }: { nutrition: NutritionEstimate }) {
  const gradientStops = foodGroups.map((group, index) => {
    const start = segmentDegrees
      .slice(0, index)
      .reduce((total, degrees) => total + degrees, 0)
    const end = start + segmentDegrees[index]
    return `${group.color} ${start}deg ${end}deg`
  })
  const gradient = `conic-gradient(${gradientStops.join(', ')})`

  return (
    <section className="grid gap-5 lg:grid-cols-[minmax(280px,0.9fr)_minmax(0,1.1fr)]">
      <div className="flex items-center justify-center rounded-[2rem] border border-white/70 bg-white/75 p-5 shadow-sm">
        <div
          aria-label="Plato familiar inteligente con seis grupos alimenticios"
          className="plate-shadow relative aspect-square w-full max-w-[360px] rounded-full"
          role="img"
          style={{ background: gradient }}
        >
          <div className="absolute inset-[28%] flex flex-col items-center justify-center rounded-full border border-white/80 bg-white text-center shadow-xl">
            <Droplets aria-hidden="true" className="text-sky-700" size={24} />
            <span className="mt-1 text-sm font-black text-cacao-900">
              Plato Familiar
            </span>
            <span className="text-xs font-semibold text-stone-600">
              Inteligente
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {foodGroups.map((group) => (
          <article
            className="rounded-3xl border border-white/80 bg-white p-4 shadow-sm"
            key={group.id}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: group.color }}
                />
                <h3 className="font-black text-cacao-900">{group.label}</h3>
              </div>
              <StatusBadge status={nutrition.foodGroupStatus[group.id]} />
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-700">
              {group.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
