import { ArrowRight, Leaf, LockKeyhole, Smartphone, UsersRound } from 'lucide-react'
import { Button } from '../components/Button'
import { EthicalNotice } from '../components/EthicalNotice'
import type { AppView } from '../domain/types'
import { usePwaInstall } from '../features/pwa/usePwaInstall'
import { useFamilyStore } from '../store/familyStore'

type WelcomePageProps = {
  onNavigate: (view: AppView) => void
}

export function WelcomePage({ onNavigate }: WelcomePageProps) {
  const members = useFamilyStore((state) => state.members)
  const familyName = useFamilyStore((state) => state.familyName)
  const { canInstall, install, isInstalled } = usePwaInstall()
  const hasProfile = familyName.trim().length > 1

  return (
    <div className="space-y-5">
      <section className="overflow-hidden rounded-[2rem] bg-cacao-900 text-white shadow-2xl shadow-stone-900/15">
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
          <div>
            <p className="inline-flex rounded-full bg-white/12 px-3 py-1 text-sm font-bold text-maiz-100">
              Mobile-first - PWA - Datos locales
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl font-black leading-[1.05] sm:text-5xl">
              NutriNexo Familiar
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-100">
              Una forma clara y visual de estimar necesidades nutricionales
              familiares sin pedir datos clinicos ni convertir la comida en presion.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                className="w-full sm:w-auto"
                icon={<ArrowRight aria-hidden="true" size={18} />}
                onClick={() => onNavigate(hasProfile ? 'resultados' : 'perfil')}
              >
                {hasProfile ? 'Ver resumen familiar' : 'Crear perfil'}
              </Button>
              {canInstall && (
                <Button
                  className="w-full sm:w-auto"
                  icon={<Smartphone aria-hidden="true" size={18} />}
                  onClick={install}
                  variant="secondary"
                >
                  Instalar app
                </Button>
              )}
            </div>
          </div>

          <div className="relative min-h-72 rounded-[1.75rem] bg-[linear-gradient(145deg,#fff8ec,#dff4ea)] p-4 text-cacao-900">
            <div className="absolute right-4 top-4 rounded-full bg-nexo-700 px-3 py-1 text-xs font-black text-white">
              {isInstalled ? 'Instalada' : 'Lista para telefono'}
            </div>
            <div className="mx-auto mt-8 aspect-square max-w-56 rounded-full bg-[conic-gradient(#127f6e_0_90deg,#f2b84b_90deg_155deg,#df5b46_155deg_220deg,#e9793d_220deg_275deg,#3182ce_275deg_315deg,#6f8f35_315deg_360deg)] p-6 shadow-2xl shadow-stone-900/20">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center">
                <Leaf aria-hidden="true" className="text-nexo-700" size={34} />
                <span className="mt-2 text-lg font-black">Plato Familiar</span>
                <span className="text-xs font-bold text-stone-600">
                  Inteligente
                </span>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white p-3 shadow-sm">
                <UsersRound aria-hidden="true" size={20} />
                <p className="mt-2 text-sm font-black">{members.length} integrantes</p>
              </div>
              <div className="rounded-2xl bg-white p-3 shadow-sm">
                <LockKeyhole aria-hidden="true" size={20} />
                <p className="mt-2 text-sm font-black">Privado local</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EthicalNotice />

      <section className="grid gap-3 sm:grid-cols-3">
        {[
          ['Perfil familiar', 'Registra integrantes con edad, actividad y objetivo general.'],
          [
            'Calculo visual',
            'Observa energia, agua, gramos e indicadores por grupo.',
          ],
          ['Guia semanal', 'Genera una semana simulada con alternativas accesibles.'],
        ].map(([title, description]) => (
          <article
            className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm"
            key={title}
          >
            <h2 className="text-lg font-black text-cacao-900">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-stone-700">{description}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
