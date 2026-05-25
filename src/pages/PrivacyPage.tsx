import { Database, LockKeyhole, ShieldCheck, Trash2 } from 'lucide-react'
import { Button } from '../components/Button'
import { EthicalNotice } from '../components/EthicalNotice'
import type { AppView } from '../domain/types'
import { useFamilyStore } from '../store/familyStore'
import { localPrivacyMessage } from '../utils/privacy'

type PrivacyPageProps = {
  onNavigate: (view: AppView) => void
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  const resetAll = useFamilyStore((state) => state.resetAll)
  const members = useFamilyStore((state) => state.members)

  return (
    <div className="space-y-5">
      <section className="rounded-[1.75rem] bg-cacao-900 p-5 text-white shadow-xl">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12">
            <LockKeyhole aria-hidden="true" size={24} />
          </span>
          <div>
            <p className="text-sm font-bold text-maiz-100">Privacidad y etica</p>
            <h1 className="text-2xl font-black leading-tight sm:text-3xl">
              Datos minimos, control local
            </h1>
          </div>
        </div>
      </section>

      <EthicalNotice />

      <section className="grid gap-3 md:grid-cols-3">
        {[
          {
            icon: Database,
            title: 'Almacenamiento',
            text: localPrivacyMessage,
          },
          {
            icon: ShieldCheck,
            title: 'Limites',
            text: 'No diagnostica enfermedades, no reemplaza consulta profesional y no indica dietas medicas.',
          },
          {
            icon: LockKeyhole,
            title: 'Datos evitados',
            text: 'No pide altura, sexo, ingresos, ubicacion exacta ni condiciones clinicas. El peso es opcional y local.',
          },
        ].map((item) => {
          const Icon = item.icon

          return (
            <article
              className="rounded-3xl border border-white/70 bg-white p-4 shadow-sm"
              key={item.title}
            >
              <Icon aria-hidden="true" className="text-nexo-700" size={24} />
              <h2 className="mt-3 text-lg font-black text-cacao-900">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-stone-700">{item.text}</p>
            </article>
          )
        })}
      </section>

      <section className="rounded-3xl border border-red-200 bg-red-50 p-4">
        <h2 className="text-lg font-black text-red-950">
          Borrar datos de este dispositivo
        </h2>
        <p className="mt-2 text-sm leading-6 text-red-900">
          Se eliminaran el perfil, integrantes y guia semanal guardada. Integrantes
          registrados ahora: {members.length}.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Button
            icon={<Trash2 aria-hidden="true" size={18} />}
            onClick={() => {
              resetAll()
              onNavigate('inicio')
            }}
            variant="danger"
          >
            Borrar mis datos
          </Button>
          <Button onClick={() => onNavigate('perfil')} variant="secondary">
            Volver al perfil
          </Button>
        </div>
      </section>
    </div>
  )
}
