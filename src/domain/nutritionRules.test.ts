import { describe, expect, it } from 'vitest'
import type { FamilyMember } from './types'
import { calculateFamilyNutrition, getBaseCaloriesByAge } from './nutritionRules'

const member: FamilyMember = {
  id: 'member-1',
  displayName: 'Mama',
  role: 'adulto',
  age: 35,
  activityLevel: 'moderado',
  goal: 'alimentacion_balanceada',
  trainingGoal: 'general',
  specialFeeding: [],
}

describe('nutritionRules', () => {
  it('uses expected base calories by age ranges', () => {
    expect(getBaseCaloriesByAge(6)).toBe(1200)
    expect(getBaseCaloriesByAge(12)).toBe(1600)
    expect(getBaseCaloriesByAge(16)).toBe(2000)
    expect(getBaseCaloriesByAge(40)).toBe(2100)
    expect(getBaseCaloriesByAge(72)).toBe(1800)
  })

  it('calculates family totals and updated serving guidance from members', () => {
    const result = calculateFamilyNutrition([member])

    expect(result.totalCalories).toBe(2100)
    expect(result.proteinGrams).toBe(131)
    expect(result.carbsGrams).toBe(237)
    expect(result.fatGrams).toBe(70)
    expect(result.waterLiters).toBe(2)
    expect(result.realFoodGrams.proteinFoods).toBe(420)
    expect(result.realFoodGrams.grainsTubersMin).toBe(160)
    expect(result.realFoodGrams.grainsTubersMax).toBe(320)
  })

  it('uses optional weight to refine calories, protein and water without diagnosis', () => {
    const result = calculateFamilyNutrition([{ ...member, weightKg: 70 }])

    expect(result.totalCalories).toBe(2100)
    expect(result.proteinGrams).toBe(98)
    expect(result.waterLiters).toBe(2.5)
    expect(result.memberEstimates[0].weightKg).toBe(70)
  })

  it('prioritizes protein over flour and tuber grams for definition goals', () => {
    const result = calculateFamilyNutrition([
      { ...member, weightKg: 70, trainingGoal: 'definicion' },
    ])

    expect(result.proteinGrams).toBe(140)
    expect(result.realFoodGrams.proteinFoods).toBeGreaterThan(
      result.realFoodGrams.grainsTubersMax,
    )
  })

  it('returns empty estimates without crashing', () => {
    const result = calculateFamilyNutrition([])

    expect(result.totalCalories).toBe(0)
    expect(result.memberEstimates).toEqual([])
  })
})
