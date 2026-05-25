import { Droplets, Flame, Leaf, Scale, Wheat } from 'lucide-react'
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { NutritionEstimate } from '../../domain/types'
import { formatNumber } from '../../utils/formatters'

type NutritionSummaryCardsProps = {
  nutrition: NutritionEstimate
}

export function NutritionSummaryCards({ nutrition }: NutritionSummaryCardsProps) {
  const chartData = [
    {
      name: 'Proteina',
      gramos: nutrition.realFoodGrams.proteinFoods,
      fill: '#df5b46',
    },
    {
      name: 'Vegetales',
      gramos: nutrition.realFoodGrams.vegetables,
      fill: '#127f6e',
    },
    {
      name: 'Frutas',
      gramos: nutrition.realFoodGrams.fruits,
      fill: '#e9793d',
    },
    {
      name: 'Harinas',
      gramos: nutrition.realFoodGrams.grainsTubersMax,
      fill: '#f2b84b',
    },
    {
      name: 'Grasas',
      gramos: nutrition.realFoodGrams.healthyFats,
      fill: '#6f8f35',
    },
  ]

  const cards = [
    {
      label: 'Energia familiar',
      value: `${formatNumber(nutrition.totalCalories)} kcal`,
      icon: Flame,
      className: 'bg-cacao-900 text-white',
    },
    {
      label: 'Proteina prioritaria',
      value: `${formatNumber(nutrition.proteinGrams)} g`,
      icon: Scale,
      className: 'bg-red-50 text-red-950',
    },
    {
      label: 'Vegetales + frutas',
      value: `${formatNumber(
        nutrition.realFoodGrams.vegetables + nutrition.realFoodGrams.fruits,
      )} g`,
      icon: Leaf,
      className: 'bg-emerald-50 text-emerald-950',
    },
    {
      label: 'Harinas/tuberculos',
      value: `${formatNumber(nutrition.realFoodGrams.grainsTubersMin)}-${formatNumber(
        nutrition.realFoodGrams.grainsTubersMax,
      )} g`,
      icon: Wheat,
      className: 'bg-amber-50 text-amber-950',
    },
    {
      label: 'Grasas saludables',
      value: `${formatNumber(nutrition.fatGrams)} g`,
      icon: Scale,
      className: 'bg-lime-50 text-lime-950',
    },
    {
      label: 'Agua estimada',
      value: `${formatNumber(Math.round(nutrition.waterLiters * 1000))} ml`,
      icon: Droplets,
      className: 'bg-sky-50 text-sky-950',
    },
  ]

  return (
    <section className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        {cards.map((card) => {
          const Icon = card.icon

          return (
            <article
              className={`rounded-3xl p-4 shadow-sm ${card.className}`}
              key={card.label}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold opacity-80">{card.label}</p>
                <Icon aria-hidden="true" size={20} />
              </div>
              <p className="mt-5 text-2xl font-black tracking-normal">
                {card.value}
              </p>
            </article>
          )
        })}
      </div>

      <article className="rounded-3xl border border-white/70 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-black text-cacao-900">
              Guia familiar en gramos
            </h2>
            <p className="text-sm text-stone-600">
              Incluye gramos aproximados de proteina alimentaria, vegetales,
              frutas, harinas/tuberculos y grasas saludables.
            </p>
          </div>
        </div>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer height="100%" width="100%">
            <BarChart data={chartData} margin={{ left: -20, right: 10 }}>
              <XAxis dataKey="name" fontSize={12} tickLine={false} />
              <YAxis fontSize={12} tickLine={false} width={44} />
              <Tooltip
                cursor={{ fill: 'rgba(18,127,110,0.08)' }}
                formatter={(value) => [`${value} g`, 'Estimado']}
              />
              <Bar dataKey="gramos" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  )
}
