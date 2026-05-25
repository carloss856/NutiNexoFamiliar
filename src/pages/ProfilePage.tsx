import { useEffect, useState } from 'react'
import { ArrowRight, UsersRound } from 'lucide-react'
import { Button } from '../components/Button'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { EthicalNotice } from '../components/EthicalNotice'
import type { AppView, FamilyMember, FamilyMemberInput } from '../domain/types'
import type { FamilyProfileFormValues } from '../domain/validationSchemas'
import { FamilyMemberForm } from '../features/family/FamilyMemberForm'
import { FamilyProfileForm } from '../features/family/FamilyProfileForm'
import { MemberList } from '../features/family/MemberList'
import { useFamilyStore } from '../store/familyStore'

type ProfilePageProps = {
  onNavigate: (view: AppView) => void
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const {
    addMember,
    familyName,
    members,
    privacyAccepted,
    removeMember,
    setFamilyProfile,
    updateMember,
  } = useFamilyStore()
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null)
  const [pendingDelete, setPendingDelete] = useState<FamilyMember | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!message) return undefined

    const timer = window.setTimeout(() => setMessage(''), 2200)
    return () => window.clearTimeout(timer)
  }, [message])

  const saveProfile = (values: FamilyProfileFormValues) => {
    setFamilyProfile(values.familyName, values.privacyAccepted)
    setMessage('Perfil familiar guardado.')
  }

  const saveMember = (values: FamilyMemberInput) => {
    if (editingMember) {
      updateMember(editingMember.id, values)
      setEditingMember(null)
      setMessage('Integrante actualizado.')
      return
    }

    addMember(values)
    setMessage('Integrante agregado.')
  }

  const canCalculate = familyName.trim().length > 1 && privacyAccepted && members.length > 0

  return (
    <div className="space-y-5">
      <section className="rounded-[1.75rem] bg-cacao-900 p-5 text-white shadow-xl shadow-stone-900/10">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12">
            <UsersRound aria-hidden="true" size={24} />
          </span>
          <div>
            <p className="text-sm font-bold text-maiz-100">Perfil familiar</p>
            <h1 className="text-2xl font-black leading-tight sm:text-3xl">
              Datos simples, sin informacion sensible
            </h1>
          </div>
        </div>
      </section>

      <EthicalNotice />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="space-y-5">
          <FamilyProfileForm
            familyName={familyName}
            onSubmit={saveProfile}
            privacyAccepted={privacyAccepted}
          />
          <FamilyMemberForm
            disabled={!editingMember && members.length >= 10}
            editingMember={editingMember}
            onCancelEdit={() => setEditingMember(null)}
            onSubmit={saveMember}
          />
        </div>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black text-cacao-900">Integrantes</h2>
              <p className="text-sm text-stone-600">{members.length}/10 registrados</p>
            </div>
            <Button
              disabled={!canCalculate}
              icon={<ArrowRight aria-hidden="true" size={18} />}
              onClick={() => onNavigate('resultados')}
            >
              Calcular
            </Button>
          </div>

          {!canCalculate && (
            <p className="rounded-2xl bg-amber-50 p-3 text-sm font-semibold leading-6 text-amber-950">
              Guarda el perfil, acepta el aviso y agrega al menos un integrante para
              ver el calculo.
            </p>
          )}

          <MemberList
            members={members}
            onDelete={setPendingDelete}
            onEdit={setEditingMember}
          />
        </section>
      </div>

      {message && (
        <p
          aria-live="polite"
          className="fixed left-4 right-4 top-20 z-40 mx-auto max-w-sm rounded-2xl bg-nexo-700 px-4 py-3 text-center text-sm font-bold text-white shadow-xl"
        >
          {message}
        </p>
      )}

      <ConfirmDialog
        confirmLabel="Eliminar"
        description="Se quitara del calculo familiar y tambien se borrara la guia semanal generada."
        isOpen={Boolean(pendingDelete)}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            removeMember(pendingDelete.id)
            setMessage('Integrante eliminado.')
          }
          setPendingDelete(null)
        }}
        title={`Eliminar ${pendingDelete?.displayName ?? 'integrante'}`}
      />
    </div>
  )
}
