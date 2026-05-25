import type { FamilyMember, WeeklyGuideDay } from '../domain/types'

const weeklyBase: WeeklyGuideDay[] = [
  {
    day: 'Lunes',
    breakfast: 'Arepa asada con huevo y tomate',
    lunch: 'Arroz, caraotas, ensalada de repollo y aguacate',
    dinner: 'Sopa de pollo con auyama y yuca',
    snack: 'Cambur o fruta de temporada',
    note: 'Buen dia para reforzar vegetales desde el almuerzo.',
  },
  {
    day: 'Martes',
    breakfast: 'Avena cocida con cambur',
    lunch: 'Pollo guisado, arroz y ensalada de zanahoria',
    dinner: 'Tortilla con vegetales y arepa pequena',
    snack: 'Mani o fruta picada',
    note: 'Mantener agua visible durante la tarde.',
  },
  {
    day: 'Miercoles',
    breakfast: 'Cachapa pequena con queso moderado',
    lunch: 'Lentejas con arroz y ensalada fresca',
    dinner: 'Pescado o sardina con yuca y tomate',
    snack: 'Lechosa o mango de temporada',
    note: 'Alternar proteina animal y vegetal ayuda al presupuesto.',
  },
  {
    day: 'Jueves',
    breakfast: 'Arepa con caraotas refritas suaves',
    lunch: 'Pasta con carne molida o lentejas y ensalada',
    dinner: 'Crema de auyama con huevo sancochado',
    snack: 'Yogur natural o fruta',
    note: 'Cuidar porciones de harinas si el dia fue poco activo.',
  },
  {
    day: 'Viernes',
    breakfast: 'Pan integral o arepa con aguacate y huevo',
    lunch: 'Arroz con pollo, vegetales y ensalada',
    dinner: 'Ensalada tibia de papa, zanahoria y atun',
    snack: 'Patilla o cambur',
    note: 'Cerrar la semana con comida sencilla y colorida.',
  },
  {
    day: 'Sabado',
    breakfast: 'Perico con arepa y fruta',
    lunch: 'Caraotas, arroz, tajada horneada y ensalada',
    dinner: 'Sopa familiar de vegetales con pollo',
    snack: 'Cotufas caseras o fruta',
    note: 'Una preparacion grande puede rendir para varias comidas.',
  },
  {
    day: 'Domingo',
    breakfast: 'Avena o arepa con queso moderado',
    lunch: 'Proteina familiar, carbohidrato sencillo y ensalada grande',
    dinner: 'Cena ligera con vegetales y huevo o legumbres',
    snack: 'Fruta compartida',
    note: 'Planificar compras pequenas reduce desperdicio.',
  },
]

function getAdaptationNote(members: FamilyMember[]) {
  const hasToddler = members.some((member) => member.age < 3)
  const hasSoftTexture = members.some(
    (member) => (member.specialFeeding ?? []).includes('textura_suave'),
  )
  const hasVegetarian = members.some(
    (member) => (member.specialFeeding ?? []).includes('vegetariana'),
  )
  const avoidsDairy = members.some(
    (member) => (member.specialFeeding ?? []).includes('evita_lacteos'),
  )
  const avoidsGluten = members.some(
    (member) => (member.specialFeeding ?? []).includes('evita_gluten'),
  )
  const hasProfessionalGuidance = members.some(
    (member) => (member.specialFeeding ?? []).includes('indicacion_profesional'),
  )
  const hasDefinitionOrDeficit = members.some((member) =>
    ['definicion', 'deficit'].includes(member.trainingGoal ?? 'general'),
  )
  const hasGainGoal = members.some((member) =>
    ['hipertrofia', 'superavit'].includes(member.trainingGoal ?? 'general'),
  )

  const notes: string[] = []

  if (hasDefinitionOrDeficit) {
    notes.push(
      'Para definicion o deficit, priorizar proteina en cada comida y dejar harinas/tuberculos como acompanante medido.',
    )
  }
  if (hasGainGoal) {
    notes.push(
      'Para hipertrofia o superavit, sostener proteina alta y sumar energia con harinas reales y grasas saludables.',
    )
  }
  if (hasToddler || hasSoftTexture) {
    notes.push(
      'Adaptar una porcion con vegetales cocidos, proteina suave y textura de sopa espesa, pure o papilla.',
    )
  }
  if (hasVegetarian) {
    notes.push('Ofrecer alternativa con caraotas, lentejas, huevo o lacteos si aplican.')
  }
  if (avoidsDairy) {
    notes.push('Separar porciones sin queso, leche, crema ni mezclas con lacteos.')
  }
  if (avoidsGluten) {
    notes.push('Usar arroz, maiz, yuca, papa o platano como base segura del plato.')
  }
  if (hasProfessionalGuidance) {
    notes.push('Mantener la porcion especial alineada con la indicacion profesional.')
  }

  return notes.join(' ')
}

export function buildWeeklyGuide(members: FamilyMember[]): WeeklyGuideDay[] {
  const memberCount = members.length
  const familyNote =
    memberCount > 4
      ? 'Ajustar cantidades por tandas y priorizar preparaciones rendidoras.'
      : 'Ajustar cantidades con calma segun apetito y actividad.'
  const adaptation = getAdaptationNote(members)

  return weeklyBase.map((day) => ({
    ...day,
    note: `${day.note} ${familyNote}`,
    adaptation: adaptation || undefined,
  }))
}
