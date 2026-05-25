export type AppView =
  | 'inicio'
  | 'perfil'
  | 'resultados'
  | 'plato'
  | 'guia'
  | 'privacidad'

export type ActivityLevel = 'bajo' | 'moderado' | 'alto'

export type GeneralGoal =
  | 'mantener_habitos'
  | 'mejorar_energia'
  | 'alimentacion_balanceada'
  | 'apoyar_crecimiento'

export type TrainingGoal =
  | 'general'
  | 'hipertrofia'
  | 'definicion'
  | 'deficit'
  | 'superavit'

export type FamilyRole =
  | 'adulto'
  | 'adolescente'
  | 'nino'
  | 'adulto_mayor'
  | 'otro'

export type SpecialFeedingNeed =
  | 'vegetariana'
  | 'evita_lacteos'
  | 'evita_gluten'
  | 'textura_suave'
  | 'indicacion_profesional'

export type FoodGroupId =
  | 'proteinas'
  | 'carbohidratos'
  | 'grasas_saludables'
  | 'frutas'
  | 'vegetales'
  | 'agua'

export type NutritionStatus = 'suficiente' | 'reforzar' | 'reducir'

export type FamilyMember = {
  id: string
  displayName: string
  role: FamilyRole
  age: number
  weightKg?: number
  activityLevel: ActivityLevel
  goal: GeneralGoal
  trainingGoal: TrainingGoal
  specialFeeding: SpecialFeedingNeed[]
}

export type FamilyMemberInput = Omit<FamilyMember, 'id'>

export type FamilyProfile = {
  id: string
  familyName: string
  members: FamilyMember[]
  privacyAccepted: boolean
}

export type MemberNutritionEstimate = {
  memberId: string
  displayName: string
  calories: number
  proteinGrams: number
  carbsGrams: number
  fatGrams: number
  waterLiters: number
  weightKg?: number
}

export type RealFoodGrams = {
  proteinFoods: number
  vegetables: number
  fruits: number
  grainsTubersMin: number
  grainsTubersMax: number
  healthyFats: number
}

export type NutritionEstimate = {
  totalCalories: number
  proteinGrams: number
  carbsGrams: number
  fatGrams: number
  waterLiters: number
  realFoodGrams: RealFoodGrams
  foodGroupStatus: Record<FoodGroupId, NutritionStatus>
  memberEstimates: MemberNutritionEstimate[]
}

export type FoodGroupRecommendation = {
  id: FoodGroupId
  label: string
  shortLabel: string
  description: string
  color: string
  accent: string
  examples: string[]
  accessibleAlternatives: string[]
}

export type WeeklyGuideDay = {
  day: string
  breakfast: string
  lunch: string
  dinner: string
  snack: string
  note: string
  adaptation?: string
}
