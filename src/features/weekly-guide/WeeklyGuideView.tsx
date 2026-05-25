import { CalendarDays, RefreshCcw } from 'lucide-react'
import { Button } from '../../components/Button'
import type { WeeklyGuideDay } from '../../domain/types'

type WeeklyGuideViewProps = {
  guide: WeeklyGuideDay[]
  isGenerating: boolean
  onGenerate: () => void
}

export function WeeklyGuideView({
  guide,
  isGenerating,
  onGenerate,
}: WeeklyGuideViewProps) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 rounded-3xl border border-white/70 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-nexo-700 text-white">
            <CalendarDays aria-hidden="true" size={21} />
          </span>
          <div>
            <h2 className="text-xl font-black text-cacao-900">Guia semanal simulada</h2>
            <p className="text-sm text-stone-600">
              Siete dias con comidas familiares y alternativas accesibles.
            </p>
          </div>
        </div>
        <Button
          disabled={isGenerating}
          icon={<RefreshCcw aria-hidden="true" size={18} />}
          onClick={onGenerate}
          variant={guide.length > 0 ? 'secondary' : 'primary'}
        >
          {guide.length > 0 ? 'Regenerar' : 'Generar guia'}
        </Button>
      </div>

      {isGenerating && (
        <div
          aria-live="polite"
          className="rounded-3xl border border-amber-200 bg-amber-50 p-4 text-sm font-bold text-amber-950"
        >
          Armando una guia balanceada con datos simulados...
        </div>
      )}

      {guide.length > 0 && (
        <div className="grid gap-3 lg:grid-cols-2">
          {guide.map((day) => (
            <article
              className="rounded-3xl border border-white/70 bg-white p-4 shadow-sm"
              key={day.day}
            >
              <h3 className="text-lg font-black text-cacao-900">{day.day}</h3>
              <dl className="mt-3 space-y-3 text-sm leading-6">
                <div className="rounded-2xl bg-maiz-50 p-3">
                  <dt className="font-black text-cacao-900">Desayuno</dt>
                  <dd className="mt-1 text-stone-700">{day.breakfast}</dd>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-3">
                  <dt className="font-black text-emerald-950">Almuerzo</dt>
                  <dd className="mt-1 text-emerald-900">{day.lunch}</dd>
                </div>
                <div className="rounded-2xl bg-sky-50 p-3">
                  <dt className="font-black text-sky-950">Cena</dt>
                  <dd className="mt-1 text-sky-900">{day.dinner}</dd>
                </div>
                <div className="rounded-2xl bg-orange-50 p-3">
                  <dt className="font-black text-orange-950">Merienda</dt>
                  <dd className="mt-1 text-orange-900">{day.snack}</dd>
                </div>
              </dl>
              <p className="mt-3 rounded-2xl bg-stone-50 p-3 text-sm leading-6 text-stone-700">
                {day.note}
              </p>
              {day.adaptation && (
                <p className="mt-3 rounded-2xl bg-sky-50 p-3 text-sm font-semibold leading-6 text-sky-950">
                  {day.adaptation}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
