import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Save } from 'lucide-react'
import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Button } from '../../components/Button'
import {
  activityLevelOptions,
  goalOptions,
  roleOptions,
  specialFeedingOptions,
  trainingGoalOptions,
} from '../../data/activityLevels'
import type { FamilyMember, FamilyMemberInput } from '../../domain/types'
import {
  familyMemberSchema,
  type FamilyMemberFormValues,
} from '../../domain/validationSchemas'

const emptyMember: FamilyMemberFormValues = {
  displayName: '',
  role: 'adulto',
  age: 30,
  weightKg: undefined,
  activityLevel: 'moderado',
  goal: 'alimentacion_balanceada',
  trainingGoal: 'general',
  specialFeeding: [],
}

type FamilyMemberFormProps = {
  editingMember?: FamilyMember | null
  disabled?: boolean
  onCancelEdit: () => void
  onSubmit: (values: FamilyMemberInput) => void
}

export function FamilyMemberForm({
  editingMember,
  disabled,
  onCancelEdit,
  onSubmit,
}: FamilyMemberFormProps) {
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
    setValue,
  } = useForm<FamilyMemberFormValues>({
    resolver: zodResolver(familyMemberSchema),
    defaultValues: { ...emptyMember, ...editingMember },
  })

  useEffect(() => {
    reset({ ...emptyMember, ...editingMember })
  }, [editingMember, reset])

  const specialFeeding = useWatch({ control, name: 'specialFeeding' })
  const selectedCare = specialFeeding ?? []
  const hasSpecialFeeding = selectedCare.length > 0

  const submit = (values: FamilyMemberFormValues) => {
    onSubmit({
      ...values,
      weightKg: values.weightKg || undefined,
      specialFeeding: values.specialFeeding ?? [],
    })
    reset(emptyMember)
  }

  return (
    <form
      className="rounded-3xl border border-cacao-900/10 bg-white p-4 shadow-sm"
      onSubmit={handleSubmit(submit)}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-black text-cacao-900">
          {editingMember ? 'Editar integrante' : 'Agregar integrante'}
        </h2>
        {editingMember && (
          <Button onClick={onCancelEdit} variant="ghost">
            Cancelar
          </Button>
        )}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="text-sm font-bold text-cacao-900" htmlFor="displayName">
            Nombre o rol referencial
          </label>
          <input
            className="mt-2 min-h-12 w-full rounded-2xl border border-cacao-900/10 bg-maiz-50 px-4 text-base"
            id="displayName"
            placeholder="Ej. Mama, Abuelo, Hijo mayor"
            {...register('displayName')}
          />
          {errors.displayName && (
            <p className="mt-2 text-sm font-semibold text-red-700">
              {errors.displayName.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-bold text-cacao-900" htmlFor="role">
            Rol
          </label>
          <select
            className="mt-2 min-h-12 w-full rounded-2xl border border-cacao-900/10 bg-maiz-50 px-4 text-base"
            id="role"
            {...register('role')}
          >
            {roleOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-bold text-cacao-900" htmlFor="age">
            Edad
          </label>
          <input
            className="mt-2 min-h-12 w-full rounded-2xl border border-cacao-900/10 bg-maiz-50 px-4 text-base"
            id="age"
            inputMode="numeric"
            min={2}
            max={100}
            type="number"
            {...register('age', { valueAsNumber: true })}
          />
          {errors.age && (
            <p className="mt-2 text-sm font-semibold text-red-700">
              {errors.age.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="text-sm font-bold text-cacao-900" htmlFor="weightKg">
            Peso aproximado en kg (opcional)
          </label>
          <input
            className="mt-2 min-h-12 w-full rounded-2xl border border-cacao-900/10 bg-maiz-50 px-4 text-base"
            id="weightKg"
            inputMode="decimal"
            min={8}
            max={250}
            placeholder="Ej. 68"
            step="0.1"
            type="number"
            {...register('weightKg', {
              setValueAs: (value) =>
                value === '' || value === null ? undefined : Number(value),
            })}
          />
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Se usa solo para refinar energia, proteina y agua estimadas. No se
            evalua peso ideal ni apariencia.
          </p>
          {errors.weightKg && (
            <p className="mt-2 text-sm font-semibold text-red-700">
              {errors.weightKg.message}
            </p>
          )}
        </div>

        <div>
          <label
            className="text-sm font-bold text-cacao-900"
            htmlFor="activityLevel"
          >
            Actividad
          </label>
          <select
            className="mt-2 min-h-12 w-full rounded-2xl border border-cacao-900/10 bg-maiz-50 px-4 text-base"
            id="activityLevel"
            {...register('activityLevel')}
          >
            {activityLevelOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-bold text-cacao-900" htmlFor="goal">
            Objetivo general
          </label>
          <select
            className="mt-2 min-h-12 w-full rounded-2xl border border-cacao-900/10 bg-maiz-50 px-4 text-base"
            id="goal"
            {...register('goal')}
          >
            {goalOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            className="text-sm font-bold text-cacao-900"
            htmlFor="trainingGoal"
          >
            Objetivo deportivo o corporal
          </label>
          <select
            className="mt-2 min-h-12 w-full rounded-2xl border border-cacao-900/10 bg-maiz-50 px-4 text-base"
            id="trainingGoal"
            {...register('trainingGoal')}
          >
            {trainingGoalOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Para hipertrofia, definicion, deficit o superavit se ajustan gramos
            de proteina, harinas/tuberculos y grasas saludables.
          </p>
        </div>

        <div className="sm:col-span-2">
          <span className="text-sm font-bold text-cacao-900">
            Alimentacion especial
          </span>
          <div
            aria-label="La persona tiene alimentacion especial"
            className="mt-2 grid grid-cols-2 gap-2 rounded-2xl bg-maiz-50 p-1"
            role="group"
          >
            <button
              aria-pressed={!hasSpecialFeeding}
              className={`min-h-11 rounded-xl px-3 text-sm font-black transition ${
                !hasSpecialFeeding
                  ? 'bg-white text-cacao-900 shadow-sm'
                  : 'text-stone-600'
              }`}
              onClick={() => setValue('specialFeeding', [])}
              type="button"
            >
              No
            </button>
            <button
              aria-pressed={hasSpecialFeeding}
              className={`min-h-11 rounded-xl px-3 text-sm font-black transition ${
                hasSpecialFeeding
                  ? 'bg-cacao-900 text-white shadow-sm'
                  : 'text-stone-600'
              }`}
              onClick={() => setValue('specialFeeding', ['textura_suave'])}
              type="button"
            >
              Si
            </button>
          </div>

          {hasSpecialFeeding && (
            <div className="mt-3">
              <fieldset className="space-y-2">
                <legend className="text-sm font-bold text-cacao-900">
                  Tipos de cuidado alimentario
                </legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {specialFeedingOptions.map((option) => (
                    <label
                      className="flex min-h-12 items-start gap-3 rounded-2xl border border-cacao-900/10 bg-maiz-50 p-3 text-sm leading-5"
                      key={option.value}
                    >
                      <input
                        className="mt-0.5 h-5 w-5 rounded border-cacao-900/20 accent-nexo-700"
                        type="checkbox"
                        value={option.value}
                        {...register('specialFeeding')}
                      />
                      <span>
                        <span className="block font-black text-cacao-900">
                          {option.label}
                        </span>
                        <span className="mt-1 block text-stone-600">
                          {option.description}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Puedes marcar varias opciones. No escribas diagnosticos. Si hay
                una indicacion medica, sigue la orientacion de su profesional de
                salud.
              </p>
            </div>
          )}
        </div>
      </div>

      {disabled && (
        <p className="mt-4 rounded-2xl bg-amber-50 p-3 text-sm font-semibold text-amber-950">
          El prototipo acepta hasta 10 integrantes para mantener claridad visual.
        </p>
      )}

      <Button
        className="mt-5 w-full sm:w-auto"
        disabled={disabled || isSubmitting}
        icon={
          editingMember ? (
            <Save aria-hidden="true" size={18} />
          ) : (
            <Plus aria-hidden="true" size={18} />
          )
        }
        type="submit"
      >
        {editingMember ? 'Guardar cambios' : 'Agregar integrante'}
      </Button>
    </form>
  )
}
