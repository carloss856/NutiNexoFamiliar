import { useState } from 'react'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { EthicalNotice } from '../components/EthicalNotice'
import { buildWeeklyGuide } from '../data/mockWeeklyGuide'
import type { AppView, NutritionEstimate } from '../domain/types'
import { FeedingGuidancePanel } from '../features/nutrition/FeedingGuidancePanel'
import { WeeklyGuideView } from '../features/weekly-guide/WeeklyGuideView'
import { useFamilyStore } from '../store/familyStore'

type GuidePageProps = {
  nutrition: NutritionEstimate
  onNavigate: (view: AppView) => void
}

export function GuidePage({ nutrition, onNavigate }: GuidePageProps) {
  const { members, setWeeklyGuide, weeklyGuide } = useFamilyStore()
  const [isGenerating, setIsGenerating] = useState(false)

  if (members.length === 0 || nutrition.totalCalories === 0) {
    return (
      <EmptyState
        action={
          <Button onClick={() => onNavigate('perfil')} variant="secondary">
            Crear perfil familiar
          </Button>
        }
        description="La guia se genera despues del calculo familiar para mantener coherencia."
        title="Guia semanal pendiente"
      />
    )
  }

  const generateGuide = () => {
    setIsGenerating(true)
    window.setTimeout(() => {
      setWeeklyGuide(buildWeeklyGuide(members))
      setIsGenerating(false)
    }, 650)
  }

  return (
    <div className="space-y-5">
      <section className="rounded-[1.75rem] bg-white p-5 shadow-sm">
        <p className="text-sm font-bold text-nexo-700">Planificacion simple</p>
        <h1 className="mt-1 text-2xl font-black leading-tight text-cacao-900 sm:text-3xl">
          Guia semanal de alimentacion
        </h1>
        <p className="mt-2 text-sm leading-6 text-stone-700">
          Es una simulacion para inspirar compras y combinaciones, no una dieta
          personalizada.
        </p>
      </section>

      <WeeklyGuideView
        guide={weeklyGuide ?? []}
        isGenerating={isGenerating}
        onGenerate={generateGuide}
      />

      <FeedingGuidancePanel members={members} />

      <EthicalNotice />
    </div>
  )
}
