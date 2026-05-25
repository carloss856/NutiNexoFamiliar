import { Edit3, Trash2 } from 'lucide-react'
import {
  activityLevelOptions,
  goalOptions,
  roleOptions,
  specialFeedingOptions,
  trainingGoalOptions,
} from '../../data/activityLevels'
import type { FamilyMember } from '../../domain/types'

type MemberListProps = {
  members: FamilyMember[]
  onEdit: (member: FamilyMember) => void
  onDelete: (member: FamilyMember) => void
}

function labelFor<T extends string>(options: Array<{ value: T; label: string }>, value: T) {
  return options.find((option) => option.value === value)?.label ?? value
}

export function MemberList({ members, onEdit, onDelete }: MemberListProps) {
  if (members.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-cacao-900/20 bg-white/70 p-5 text-sm leading-6 text-stone-700">
        Aun no hay integrantes. Agrega el primero para activar el calculo familiar.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {members.map((member) => (
        <article
          className="rounded-3xl border border-white/80 bg-white p-4 shadow-sm"
          key={member.id}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-black text-cacao-900">
                {member.displayName}
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                {labelFor(roleOptions, member.role)} - {member.age} anos
                {member.weightKg ? ` - ${member.weightKg} kg` : ''}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                aria-label={`Editar ${member.displayName}`}
                className="flex min-h-11 min-w-11 items-center justify-center rounded-2xl bg-maiz-50 text-cacao-900"
                onClick={() => onEdit(member)}
                type="button"
              >
                <Edit3 aria-hidden="true" size={18} />
              </button>
              <button
                aria-label={`Eliminar ${member.displayName}`}
                className="flex min-h-11 min-w-11 items-center justify-center rounded-2xl bg-red-50 text-red-800"
                onClick={() => onDelete(member)}
                type="button"
              >
                <Trash2 aria-hidden="true" size={18} />
              </button>
            </div>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-2xl bg-emerald-50 p-3">
              <dt className="font-bold text-emerald-950">Actividad</dt>
              <dd className="mt-1 text-emerald-900">
                {labelFor(activityLevelOptions, member.activityLevel)}
              </dd>
            </div>
            <div className="rounded-2xl bg-amber-50 p-3">
              <dt className="font-bold text-amber-950">Objetivo</dt>
              <dd className="mt-1 text-amber-900">
                {labelFor(goalOptions, member.goal)}
              </dd>
            </div>
            <div className="col-span-2 rounded-2xl bg-violet-50 p-3">
              <dt className="font-bold text-violet-950">Objetivo deportivo</dt>
              <dd className="mt-1 text-violet-900">
                {labelFor(trainingGoalOptions, member.trainingGoal ?? 'general')}
              </dd>
            </div>
            {(member.specialFeeding ?? []).length > 0 && (
              <div className="col-span-2 rounded-2xl bg-sky-50 p-3">
                <dt className="font-bold text-sky-950">
                  Alimentacion especial
                </dt>
                <dd className="mt-2 flex flex-wrap gap-2 text-sky-900">
                  {(member.specialFeeding ?? []).map((care) => (
                    <span
                      className="rounded-full bg-white px-2.5 py-1 text-xs font-black"
                      key={care}
                    >
                      {labelFor(specialFeedingOptions, care)}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </article>
      ))}
    </div>
  )
}
