import { ArrowRight } from 'lucide-react'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import type { AppView, NutritionEstimate } from '../domain/types'
import { FamilyPlate } from '../features/nutrition/FamilyPlate'
import { useFamilyStore } from '../store/familyStore'

type PlatePageProps = {
  nutrition: NutritionEstimate
  onNavigate: (view: AppView) => void
}

export function PlatePage({ nutrition, onNavigate }: PlatePageProps) {
  const members = useFamilyStore((state) => state.members)

  if (members.length === 0) {
    return (
      <EmptyState
        action={
          <Button onClick={() => onNavigate('perfil')} variant="secondary">
            Agregar integrantes
          </Button>
        }
        description="El plato necesita al menos un integrante para mostrar prioridades familiares."
        title="El plato familiar esta vacio"
      />
    )
  }

  return (
    <div className="space-y-5">
      <section className="rounded-[1.75rem] bg-white p-5 shadow-sm">
        <p className="text-sm font-bold text-nexo-700">Visualizacion principal</p>
        <h1 className="mt-1 text-2xl font-black leading-tight text-cacao-900 sm:text-3xl">
          Plato Familiar Inteligente
        </h1>
        <p className="mt-2 text-sm leading-6 text-stone-700">
          Los indicadores ayudan a conversar sobre variedad, hidratacion y porciones
          sin convertir la comida en una regla rigida.
        </p>
      </section>

      <FamilyPlate nutrition={nutrition} />

      <Button
        className="w-full sm:w-auto"
        icon={<ArrowRight aria-hidden="true" size={18} />}
        onClick={() => onNavigate('guia')}
      >
        Ir a guia semanal
      </Button>
    </div>
  )
}
