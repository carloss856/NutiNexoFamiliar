import { describe, expect, it } from 'vitest'
import { familyMemberSchema, familyProfileSchema } from './validationSchemas'

describe('validationSchemas', () => {
  it('accepts a simple valid family profile', () => {
    const result = familyProfileSchema.safeParse({
      familyName: 'Familia Garcia',
      privacyAccepted: true,
    })

    expect(result.success).toBe(true)
  })

  it('rejects sensitive-looking markup in display names', () => {
    const result = familyMemberSchema.safeParse({
      displayName: '<script>alert(1)</script>',
      role: 'adulto',
      age: 30,
      weightKg: undefined,
      activityLevel: 'moderado',
      goal: 'alimentacion_balanceada',
      trainingGoal: 'general',
      specialFeeding: [],
    })

    expect(result.success).toBe(false)
  })

  it('rejects ages outside the prototype range', () => {
    const result = familyMemberSchema.safeParse({
      displayName: 'Bebe',
      role: 'nino',
      age: 1,
      activityLevel: 'bajo',
      goal: 'apoyar_crecimiento',
      trainingGoal: 'general',
      specialFeeding: [],
    })

    expect(result.success).toBe(false)
  })
})
