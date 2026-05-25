import type { ReactNode } from 'react'
import {
  BookOpenText,
  ChartNoAxesColumnIncreasing,
  Home,
  LockKeyhole,
  Salad,
  Settings2,
  Smartphone,
  Utensils,
  WifiOff,
} from 'lucide-react'
import { Button } from '../components/Button'
import type { AppView } from '../domain/types'
import { usePwaInstall } from '../features/pwa/usePwaInstall'
import { cn } from '../utils/cn'

type AppShellProps = {
  activeView: AppView
  children: ReactNode
  onNavigate: (view: AppView) => void
}

const navItems: Array<{
  view: AppView
  label: string
  icon: typeof Home
}> = [
  { view: 'inicio', label: 'Inicio', icon: Home },
  { view: 'perfil', label: 'Perfil', icon: Settings2 },
  { view: 'resultados', label: 'Resultados', icon: ChartNoAxesColumnIncreasing },
  { view: 'plato', label: 'Plato', icon: Salad },
  { view: 'guia', label: 'Guia', icon: BookOpenText },
]

export function AppShell({ activeView, children, onNavigate }: AppShellProps) {
  const { canInstall, install, isInstalled, isOnline, offlineReady, updateReady } =
    usePwaInstall()

  return (
    <div className="min-h-svh bg-[radial-gradient(circle_at_top_left,#fff2cd_0,#fff8ec_34%,#f6f7ef_68%,#e9f4f0_100%)] text-cacao-900">
      <header className="sticky top-0 z-30 border-b border-cacao-900/10 bg-maiz-50/92 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <button
            className="flex min-h-11 items-center gap-3 rounded-xl text-left"
            onClick={() => onNavigate('inicio')}
            type="button"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-nexo-700 text-white shadow-lg shadow-emerald-900/20">
              <Utensils aria-hidden="true" size={20} />
            </span>
            <span>
              <span className="block text-sm font-black leading-tight">
                NutriNexo
              </span>
              <span className="block text-xs font-medium text-stone-600">
                Familiar
              </span>
            </span>
          </button>

          <div className="flex items-center gap-2">
            {!isOnline && (
              <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-stone-900 px-3 text-xs font-bold text-white">
                <WifiOff aria-hidden="true" size={14} />
                Offline
              </span>
            )}
            {canInstall && (
              <Button
                className="hidden sm:inline-flex"
                icon={<Smartphone aria-hidden="true" size={17} />}
                onClick={install}
                variant="secondary"
              >
                Instalar
              </Button>
            )}
            <button
              aria-label="Ver privacidad"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-cacao-900/10 bg-white text-cacao-900 shadow-sm"
              onClick={() => onNavigate('privacidad')}
              type="button"
            >
              <LockKeyhole aria-hidden="true" size={19} />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-5 px-4 pb-28 pt-5 md:grid-cols-[220px_minmax(0,1fr)] md:pb-8">
        <aside className="sticky top-20 hidden h-fit rounded-3xl border border-white/70 bg-white/75 p-3 shadow-sm backdrop-blur md:block">
          <nav aria-label="Navegacion principal" className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeView === item.view

              return (
                <button
                  className={cn(
                    'flex min-h-12 w-full items-center gap-3 rounded-2xl px-3 text-left text-sm font-bold transition',
                    isActive
                      ? 'bg-cacao-900 text-white shadow-md'
                      : 'text-stone-700 hover:bg-maiz-50',
                  )}
                  key={item.view}
                  onClick={() => onNavigate(item.view)}
                  type="button"
                >
                  <Icon aria-hidden="true" size={18} />
                  {item.label}
                </button>
              )
            })}
          </nav>
          <div className="mt-4 rounded-2xl bg-emerald-50 p-3 text-xs leading-5 text-emerald-950">
            {isInstalled
              ? 'Instalada en modo app cuando el navegador lo permite.'
              : 'Lista para instalar como acceso directo en telefonos compatibles.'}
          </div>
        </aside>

        <main className="min-w-0">{children}</main>
      </div>

      <nav
        aria-label="Navegacion movil"
        className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-cacao-900/10 bg-white/95 px-2 pt-2 shadow-[0_-12px_30px_rgba(39,29,24,0.12)] backdrop-blur md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeView === item.view

            return (
              <button
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-bold transition',
                  isActive ? 'bg-cacao-900 text-white' : 'text-stone-600',
                )}
                key={item.view}
                onClick={() => onNavigate(item.view)}
                type="button"
              >
                <Icon aria-hidden="true" size={19} />
                {item.label}
              </button>
            )
          })}
        </div>
      </nav>

      <div className="fixed bottom-24 left-4 right-4 z-30 mx-auto max-w-md space-y-2 md:bottom-6 md:left-auto md:right-6">
        {canInstall && (
          <button
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-cacao-900 px-4 text-sm font-bold text-white shadow-xl md:hidden"
            onClick={install}
            type="button"
          >
            <Smartphone aria-hidden="true" size={18} />
            Instalar en este telefono
          </button>
        )}
        {(offlineReady || updateReady) && (
          <p
            aria-live="polite"
            className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-950 shadow-lg"
          >
            {updateReady
              ? 'Hay una version nueva disponible al recargar.'
              : 'La app quedo lista para abrir con conexion limitada.'}
          </p>
        )}
      </div>
    </div>
  )
}
