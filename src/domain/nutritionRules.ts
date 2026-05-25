import type {
  ActivityLevel,
  FamilyMember,
  FoodGroupId,
  GeneralGoal,
  NutritionEstimate,
  NutritionStatus,
  RealFoodGrams,
  TrainingGoal,
} from './types'

const activityFactors: Record<ActivityLevel, number> = {
  bajo: 0.95,
  moderado: 1,
  alto: 1.15,
}

const goalFactors: Record<GeneralGoal, number> = {
  mantener_habitos: 1,
  mejorar_energia: 1.03,
  alimentacion_balanceada: 1,
  apoyar_crecimiento: 1.05,
}

const trainingEnergyFactors: Record<TrainingGoal, number> = {
  general: 1,
  hipertrofia: 1.08,
  definicion: 0.9,
  deficit: 0.85,
  superavit: 1.12,
}

const gramPatterns: Array<{ calories: number; grams: RealFoodGrams }> = [
  {
    calories: 1000,
    grams: {
      proteinFoods: 110,
      vegetables: 125,
      fruits: 150,
      grainsTubersMin: 80,
      grainsTubersMax: 160,
      healthyFats: 13,
    },
  },
  {
    calories: 1200,
    grams: {
      proteinFoods: 150,
      vegetables: 175,
      fruits: 150,
      grainsTubersMin: 120,
      grainsTubersMax: 220,
      healthyFats: 13,
    },
  },
  {
    calories: 1400,
    grams: {
      proteinFoods: 190,
      vegetables: 175,
      fruits: 225,
      grainsTubersMin: 140,
      grainsTubersMax: 260,
      healthyFats: 13,
    },
  },
  {
    calories: 1600,
    grams: {
      proteinFoods: 255,
      vegetables: 250,
      fruits: 225,
      grainsTubersMin: 140,
      grainsTubersMax: 260,
      healthyFats: 18,
    },
  },
  {
    calories: 1800,
    grams: {
      proteinFoods: 255,
      vegetables: 300,
      fruits: 225,
      grainsTubersMin: 160,
      grainsTubersMax: 320,
      healthyFats: 20,
    },
  },
  {
    calories: 2000,
    grams: {
      proteinFoods: 300,
      vegetables: 300,
      fruits: 300,
      grainsTubersMin: 160,
      grainsTubersMax: 320,
      healthyFats: 23,
    },
  },
  {
    calories: 2400,
    grams: {
      proteinFoods: 340,
      vegetables: 350,
      fruits: 300,
      grainsTubersMin: 220,
      grainsTubersMax: 420,
      healthyFats: 25,
    },
  },
  {
    calories: 2800,
    grams: {
      proteinFoods: 385,
      vegetables: 425,
      fruits: 375,
      grainsTubersMin: 260,
      grainsTubersMax: 520,
      healthyFats: 30,
    },
  },
  {
    calories: 3200,
    grams: {
      proteinFoods: 385,
      vegetables: 475,
      fruits: 375,
      grainsTubersMin: 260,
      grainsTubersMax: 520,
      healthyFats: 40,
    },
  },
]

const emptyFoodGrams: RealFoodGrams = {
  proteinFoods: 0,
  vegetables: 0,
  fruits: 0,
  grainsTubersMin: 0,
  grainsTubersMax: 0,
  healthyFats: 0,
}

export const disclaimerText =
  'Estimacion educativa, no medica, no sustituye a un nutricionista.'

export function getBaseCaloriesByAge(age: number) {
  if (age <= 8) return 1200
  if (age <= 13) return 1600
  if (age <= 18) return 2000
  if (age <= 59) return 2100
  return 1800
}

function getTrainingGoal(member: FamilyMember) {
  return member.trainingGoal ?? 'general'
}

function getGoalFactor(member: FamilyMember) {
  if (member.goal === 'apoyar_crecimiento' && member.age >= 18) return 1
  return goalFactors[member.goal]
}

function estimateMemberCalories(member: FamilyMember) {
  const ageActivityEstimate =
    getBaseCaloriesByAge(member.age) * activityFactors[member.activityLevel]
  const weightEstimate = getWeightCalorieEstimate(member)
  const adjustedEstimate = weightEstimate
    ? clamp(ageActivityEstimate * 0.6 + weightEstimate * 0.4, {
        min: ageActivityEstimate * 0.75,
        max: ageActivityEstimate * 1.35,
      })
    : ageActivityEstimate

  return (
    adjustedEstimate *
    getGoalFactor(member) *
    trainingEnergyFactors[getTrainingGoal(member)]
  )
}

function estimateProteinGrams(member: FamilyMember, calories: number) {
  if (!member.weightKg) {
    return Math.round((calories * getProteinEnergyRatio(member)) / 4)
  }

  if (member.age < 14) {
    const childProteinByActivity: Record<ActivityLevel, number> = {
      bajo: 1.1,
      moderado: 1.2,
      alto: 1.3,
    }
    return Math.round(member.weightKg * childProteinByActivity[member.activityLevel])
  }

  const sportsProteinByGoal: Record<TrainingGoal, Record<ActivityLevel, number>> = {
    general: { bajo: 1.2, moderado: 1.4, alto: 1.6 },
    hipertrofia: { bajo: 1.6, moderado: 1.8, alto: 2 },
    definicion: { bajo: 1.8, moderado: 2, alto: 2.2 },
    deficit: { bajo: 1.8, moderado: 2, alto: 2.2 },
    superavit: { bajo: 1.6, moderado: 1.8, alto: 2 },
  }

  return Math.round(
    member.weightKg *
      sportsProteinByGoal[getTrainingGoal(member)][member.activityLevel],
  )
}

function estimateFatGrams(member: FamilyMember, calories: number) {
  if (!member.weightKg || member.age < 14) {
    return Math.round((calories * getFatEnergyRatio(member)) / 9)
  }

  const sportsFatByGoal: Record<TrainingGoal, number> = {
    general: 0.8,
    hipertrofia: 0.8,
    definicion: 0.8,
    deficit: 0.7,
    superavit: 0.9,
  }
  const minimumFat = member.weightKg * sportsFatByGoal[getTrainingGoal(member)]
  const energyBasedFat = (calories * getFatEnergyRatio(member)) / 9

  return Math.round(Math.max(minimumFat, energyBasedFat))
}

function estimateCarbsGrams(calories: number, proteinGrams: number, fatGrams: number) {
  const remainingCalories = calories - proteinGrams * 4 - fatGrams * 9
  return Math.max(0, Math.round(remainingCalories / 4))
}

function estimateWaterLiters(member: FamilyMember) {
  const baseWater = member.weightKg
    ? estimateWaterByWeight(member)
    : member.age <= 8
      ? 1.3
      : member.age <= 18
        ? 1.7
        : 2
  const activityBonus = member.activityLevel === 'alto' ? 0.35 : 0
  return baseWater + activityBonus
}

function getProteinEnergyRatio(member: FamilyMember) {
  if (member.age < 14) return 0.2

  const ratios: Record<TrainingGoal, number> = {
    general: 0.25,
    hipertrofia: 0.28,
    definicion: 0.32,
    deficit: 0.3,
    superavit: 0.25,
  }

  return ratios[getTrainingGoal(member)]
}

function getFatEnergyRatio(member: FamilyMember) {
  if (member.age < 14) return 0.3

  const ratios: Record<TrainingGoal, number> = {
    general: 0.3,
    hipertrofia: 0.3,
    definicion: 0.32,
    deficit: 0.32,
    superavit: 0.32,
  }

  return ratios[getTrainingGoal(member)]
}

function getFoodGramAdjustment(member: FamilyMember) {
  const adjustments: Record<
    TrainingGoal,
    {
      proteinFoods: number
      vegetables: number
      fruits: number
      grains: number
      healthyFats: number
    }
  > = {
    general: {
      proteinFoods: 1,
      vegetables: 1,
      fruits: 1,
      grains: 1,
      healthyFats: 1,
    },
    hipertrofia: {
      proteinFoods: 1.18,
      vegetables: 1,
      fruits: 1,
      grains: 1.05,
      healthyFats: 1,
    },
    definicion: {
      proteinFoods: 1.28,
      vegetables: 1.1,
      fruits: 1,
      grains: 0.65,
      healthyFats: 1.08,
    },
    deficit: {
      proteinFoods: 1.22,
      vegetables: 1.1,
      fruits: 0.95,
      grains: 0.7,
      healthyFats: 1,
    },
    superavit: {
      proteinFoods: 1.12,
      vegetables: 1,
      fruits: 1.05,
      grains: 1.15,
      healthyFats: 1.12,
    },
  }

  return adjustments[getTrainingGoal(member)]
}

function getAdjustedFoodGrams(member: FamilyMember, calories: number) {
  const grams = getGramPattern(calories)
  const adjustment = getFoodGramAdjustment(member)

  return {
    proteinFoods: roundTo(grams.proteinFoods * adjustment.proteinFoods, 5),
    vegetables: roundTo(grams.vegetables * adjustment.vegetables, 5),
    fruits: roundTo(grams.fruits * adjustment.fruits, 5),
    grainsTubersMin: roundTo(grams.grainsTubersMin * adjustment.grains, 5),
    grainsTubersMax: roundTo(grams.grainsTubersMax * adjustment.grains, 5),
    healthyFats: roundTo(grams.healthyFats * adjustment.healthyFats, 1),
  }
}

function estimateProteinFoodGrams(proteinGrams: number) {
  return roundTo(proteinGrams * 3.2, 5)
}

function mergeProteinFoodTarget(foodGrams: RealFoodGrams, proteinGrams: number) {
  return {
    ...foodGrams,
    proteinFoods: Math.max(foodGrams.proteinFoods, estimateProteinFoodGrams(proteinGrams)),
  }
}

function estimateFamilyFoodGrams(
  members: FamilyMember[],
  memberEstimates: Array<{ calories: number; proteinGrams: number }>,
) {
  const totals = memberEstimates
    .map((estimate, index) =>
      mergeProteinFoodTarget(
        getAdjustedFoodGrams(members[index], estimate.calories),
        estimate.proteinGrams,
      ),
    )
    .reduce(addFoodGrams, emptyFoodGrams)

  return roundFoodGramTotals(totals)
}

function getGramPattern(calories: number) {
  return gramPatterns.reduce((closest, pattern) =>
    Math.abs(pattern.calories - calories) < Math.abs(closest.calories - calories)
      ? pattern
      : closest,
  ).grams
}

function addFoodGrams(total: RealFoodGrams, next: RealFoodGrams) {
  return {
    proteinFoods: total.proteinFoods + next.proteinFoods,
    vegetables: total.vegetables + next.vegetables,
    fruits: total.fruits + next.fruits,
    grainsTubersMin: total.grainsTubersMin + next.grainsTubersMin,
    grainsTubersMax: total.grainsTubersMax + next.grainsTubersMax,
    healthyFats: total.healthyFats + next.healthyFats,
  }
}

function roundFoodGramTotals(grams: RealFoodGrams) {
  return {
    proteinFoods: Math.round(grams.proteinFoods),
    vegetables: Math.round(grams.vegetables),
    fruits: Math.round(grams.fruits),
    grainsTubersMin: Math.round(grams.grainsTubersMin),
    grainsTubersMax: Math.round(grams.grainsTubersMax),
    healthyFats: Math.round(grams.healthyFats),
  }
}

function estimateWaterByWeight(member: FamilyMember) {
  const weightKg = member.weightKg ?? 0
  const multiplier = member.age < 14 ? 0.05 : 0.035
  const min = member.age < 14 ? 1 : 1.6
  const max = member.age < 14 ? 2.2 : 3.2
  return clamp(weightKg * multiplier, { min, max })
}

function getWeightCalorieEstimate(member: FamilyMember) {
  if (!member.weightKg) return null

  if (member.age < 3) return member.weightKg * 85
  if (member.age <= 8) return member.weightKg * 70
  if (member.age <= 13) return member.weightKg * 50
  if (member.age <= 18) return member.weightKg * 40

  const adultFactors: Record<ActivityLevel, number> =
    member.age >= 60
      ? { bajo: 22, moderado: 26, alto: 30 }
      : { bajo: 25, moderado: 30, alto: 35 }

  return member.weightKg * adultFactors[member.activityLevel]
}

function getFoodGroupStatus(members: FamilyMember[], totalCalories: number) {
  const hasChildren = members.some((member) => member.age < 14)
  const hasHighActivity = members.some((member) => member.activityLevel === 'alto')
  const mostlyLowActivity =
    members.length > 0 &&
    members.filter((member) => member.activityLevel === 'bajo').length >=
      Math.ceil(members.length / 2)
  const hasOlderAdult = members.some((member) => member.age >= 60)

  const status: Record<FoodGroupId, NutritionStatus> = {
    proteinas: hasChildren || hasOlderAdult ? 'reforzar' : 'suficiente',
    carbohidratos: mostlyLowActivity || totalCalories > 7200 ? 'reducir' : 'suficiente',
    grasas_saludables: hasOlderAdult ? 'reforzar' : 'suficiente',
    frutas: hasChildren ? 'reforzar' : 'suficiente',
    vegetales: 'reforzar',
    agua: hasHighActivity ? 'reforzar' : 'suficiente',
  }

  return status
}

function clamp(value: number, range: { min: number; max: number }) {
  return Math.min(range.max, Math.max(range.min, value))
}

function roundTo(value: number, step: number) {
  return Math.round(value / step) * step
}

export function calculateFamilyNutrition(members: FamilyMember[]): NutritionEstimate {
  if (members.length === 0) {
    return {
      totalCalories: 0,
      proteinGrams: 0,
      carbsGrams: 0,
      fatGrams: 0,
      waterLiters: 0,
      realFoodGrams: emptyFoodGrams,
      foodGroupStatus: {
        proteinas: 'reforzar',
        carbohidratos: 'suficiente',
        grasas_saludables: 'suficiente',
        frutas: 'reforzar',
        vegetales: 'reforzar',
        agua: 'reforzar',
      },
      memberEstimates: [],
    }
  }

  const memberEstimates = members.map((member) => {
    const calories = roundTo(estimateMemberCalories(member), 10)
    const proteinGrams = estimateProteinGrams(member, calories)
    const fatGrams = estimateFatGrams(member, calories)

    return {
      memberId: member.id,
      displayName: member.displayName,
      calories,
      proteinGrams,
      carbsGrams: estimateCarbsGrams(calories, proteinGrams, fatGrams),
      fatGrams,
      waterLiters: Number(estimateWaterLiters(member).toFixed(1)),
      weightKg: member.weightKg,
    }
  })

  const totalCalories = roundTo(
    memberEstimates.reduce((total, item) => total + item.calories, 0),
    10,
  )
  const waterLiters = Number(
    memberEstimates.reduce((total, item) => total + item.waterLiters, 0).toFixed(1),
  )

  return {
    totalCalories,
    proteinGrams: memberEstimates.reduce((total, item) => total + item.proteinGrams, 0),
    carbsGrams: memberEstimates.reduce((total, item) => total + item.carbsGrams, 0),
    fatGrams: memberEstimates.reduce((total, item) => total + item.fatGrams, 0),
    waterLiters,
    realFoodGrams: estimateFamilyFoodGrams(members, memberEstimates),
    foodGroupStatus: getFoodGroupStatus(members, totalCalories),
    memberEstimates,
  }
}
