import { useMemo, useState } from 'react'
import { AppShell } from './app/AppShell'
import type { AppView } from './domain/types'
import { calculateFamilyNutrition } from './domain/nutritionRules'
import { useFamilyStore } from './store/familyStore'
import { GuidePage } from './pages/GuidePage'
import { PlatePage } from './pages/PlatePage'
import { PrivacyPage } from './pages/PrivacyPage'
import { ProfilePage } from './pages/ProfilePage'
import { ResultsPage } from './pages/ResultsPage'
import { WelcomePage } from './pages/WelcomePage'

function App() {
  const [activeView, setActiveView] = useState<AppView>('inicio')
  const members = useFamilyStore((state) => state.members)
  const nutrition = useMemo(() => calculateFamilyNutrition(members), [members])

  const goTo = (view: AppView) => setActiveView(view)

  return (
    <AppShell activeView={activeView} onNavigate={goTo}>
      {activeView === 'inicio' && <WelcomePage onNavigate={goTo} />}
      {activeView === 'perfil' && <ProfilePage onNavigate={goTo} />}
      {activeView === 'resultados' && (
        <ResultsPage nutrition={nutrition} onNavigate={goTo} />
      )}
      {activeView === 'plato' && (
        <PlatePage nutrition={nutrition} onNavigate={goTo} />
      )}
      {activeView === 'guia' && (
        <GuidePage nutrition={nutrition} onNavigate={goTo} />
      )}
      {activeView === 'privacidad' && <PrivacyPage onNavigate={goTo} />}
    </AppShell>
  )
}

export default App
