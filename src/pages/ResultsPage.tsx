import { ArrowRight, Calculator } from 'lucide-react'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { EthicalNotice } from '../components/EthicalNotice'
import { disclaimerText } from '../domain/nutritionRules'
import type { AppView, NutritionEstimate } from '../domain/types'
import { FeedingGuidancePanel } from '../features/nutrition/FeedingGuidancePanel'
import { NutritionSummaryCards } from '../features/nutrition/NutritionSummaryCards'
import { Recommendations } from '../features/nutrition/Recommendations'
import { useFamilyStore } from '../store/familyStore'
import { formatNumber } from '../utils/formatters'

type ResultsPageProps = {
  nutrition: NutritionEstimate
  onNavigate: (view: AppView) => void
}

export function ResultsPage({ nutrition, onNavigate }: ResultsPageProps) {
  const { familyName, members, privacyAccepted } = useFamilyStore()
  const canShowResults = familyName.trim().length > 1 && privacyAccepted && members.length > 0

  if (!canShowResults) {
    return (
      <EmptyState
        action={
          <Button onClick={() => onNavigate('perfil')} variant="secondary">
            Crear perfil familiar
          </Button>
        }
        description="Necesitas un perfil guardado, aviso aceptado y al menos un integrante para calcular."
        title="Todavia no hay calculo familiar"
      />
    )
  }

  return (
    <div className="space-y-5">
      <section className="rounded-[1.75rem] bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-nexo-700 text-white">
            <Calculator aria-hidden="true" size={24} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-nexo-700">{familyName}</p>
            <h1 className="text-2xl font-black leading-tight text-cacao-900 sm:text-3xl">
              Calculo nutricional familiar
            </h1>
            <p className="mt-2 text-sm leading-6 text-stone-700">{disclaimerText}</p>
          </div>
        </div>
      </section>

      <NutritionSummaryCards nutrition={nutrition} />

      <FeedingGuidancePanel members={members} />

      <section className="grid gap-3 md:grid-cols-2">
        {nutrition.memberEstimates.map((member) => (
          <article
            className="rounded-3xl border border-white/70 bg-white p-4 shadow-sm"
            key={member.memberId}
          >
            <h2 className="font-black text-cacao-900">{member.displayName}</h2>
            <p className="mt-2 text-sm text-stone-600">
              {formatNumber(member.calories)} kcal -{' '}
              {formatNumber(Math.round(member.waterLiters * 1000))} ml agua -{' '}
              {formatNumber(member.proteinGrams)} g proteina -{' '}
              {formatNumber(member.carbsGrams)} g carbos -{' '}
              {formatNumber(member.fatGrams)} g grasas
              {member.weightKg ? ` - peso usado: ${member.weightKg} kg` : ''}
            </p>
          </article>
        ))}
      </section>

      <Recommendations nutrition={nutrition} />

      <EthicalNotice />

      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          icon={<ArrowRight aria-hidden="true" size={18} />}
          onClick={() => onNavigate('plato')}
        >
          Ver plato inteligente
        </Button>
        <Button onClick={() => onNavigate('guia')} variant="secondary">
          Generar guia semanal
        </Button>
      </div>
    </div>
  )
}
