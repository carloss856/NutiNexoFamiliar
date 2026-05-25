import { describe, expect, it } from 'vitest'
import type { FamilyMember } from '../domain/types'
import { buildWeeklyGuide } from './mockWeeklyGuide'
import { getFamilyFeedingGuidance } from './specialFeedingGuidance'

const toddler: FamilyMember = {
  id: 'child-1',
  displayName: 'Hijo menor',
  role: 'nino',
  age: 2,
  activityLevel: 'moderado',
  goal: 'apoyar_crecimiento',
  trainingGoal: 'general',
  specialFeeding: [],
}

describe('special feeding guidance', () => {
  it('adds soft food guidance for children under 3', () => {
    const guidance = getFamilyFeedingGuidance([toddler])

    expect(guidance).toHaveLength(1)
    expect(guidance[0].tips.join(' ')).toMatch(/verduras cocidas/i)
    expect(guidance[0].tips.join(' ')).toMatch(/pures|papillas|sopas/i)
  })

  it('adds weekly adaptations for toddlers', () => {
    const guide = buildWeeklyGuide([toddler])

    expect(guide[0].adaptation).toMatch(/sopa espesa, pure o papilla/i)
  })

  it('adds weekly adaptations for definition goals', () => {
    const guide = buildWeeklyGuide([
      { ...toddler, age: 30, weightKg: 70, trainingGoal: 'definicion' },
    ])

    expect(guide[0].adaptation).toMatch(/proteina en cada comida/i)
    expect(guide[0].adaptation).toMatch(/harinas\/tuberculos/)
  })

  it('combines multiple special feeding cares', () => {
    const guidance = getFamilyFeedingGuidance([
      { ...toddler, age: 8, specialFeeding: ['evita_lacteos', 'evita_gluten'] },
    ])

    expect(guidance[0].label).toMatch(/Evita lacteos/)
    expect(guidance[0].label).toMatch(/Evita gluten/)
    expect(guidance[0].tips.join(' ')).toMatch(/sin leche/i)
    expect(guidance[0].tips.join(' ')).toMatch(/arroz, maiz, yuca/i)
  })
})
