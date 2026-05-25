import type { FamilyMember, SpecialFeedingNeed } from '../domain/types'

export const specialFeedingLabels: Record<SpecialFeedingNeed, string> = {
  vegetariana: 'Alimentacion vegetariana',
  evita_lacteos: 'Evita lacteos',
  evita_gluten: 'Evita gluten',
  textura_suave: 'Textura suave',
  indicacion_profesional: 'Indicacion profesional',
}

const guidanceByNeed: Record<SpecialFeedingNeed, string[]> = {
  vegetariana: [
    'Combinar legumbres como caraotas o lentejas con cereales como arroz, maiz o avena.',
    'Si la familia los consume, huevos y lacteos pueden apoyar variedad proteica.',
  ],
  evita_lacteos: [
    'Priorizar comidas sin leche, queso ni crema, revisando preparaciones mezcladas.',
    'Usar proteinas como huevo, pollo, pescado, caraotas o lentejas segun disponibilidad.',
  ],
  evita_gluten: [
    'Priorizar acompanantes naturalmente libres de gluten como arroz, maiz, yuca, papa o platano.',
    'Evitar mezclar con pan, pasta o harinas de trigo cuando no correspondan.',
  ],
  textura_suave: [
    'Usar sopas espesas, pures, papillas, cremas y alimentos blandos faciles de masticar.',
    'Ajustar textura sin perder variedad: vegetales cocidos, proteinas suaves y acompanantes sencillos.',
  ],
  indicacion_profesional: [
    'Usar esta app solo como apoyo visual y seguir la pauta dada por el profesional de salud.',
    'No reemplazar cantidades, restricciones o tratamientos indicados individualmente.',
  ],
}

const toddlerGuidance = [
  'Para menores de 3 anos, priorizar verduras cocidas con proteinas suaves en sopas, pures o papillas.',
  'Ofrecer alimentos blandos y seguros, adaptando textura y tamano a su capacidad de masticar.',
  'Mantener supervision al comer y evitar que la app sustituya orientacion pediatrica o nutricional.',
]

export function getMemberFeedingGuidance(member: FamilyMember) {
  const tips: string[] = []

  if (member.age < 3) {
    tips.push(...toddlerGuidance)
  }

  const specialFeeding = member.specialFeeding ?? []
  specialFeeding.forEach((care) => {
    tips.push(...guidanceByNeed[care])
  })

  return [...new Set(tips)]
}

function getGuidanceLabel(member: FamilyMember) {
  const labels = (member.specialFeeding ?? []).map((care) => specialFeedingLabels[care])

  if (member.age < 3) {
    labels.unshift('Menor de 3 anos')
  }

  return labels.join(' + ')
}

export function getFamilyFeedingGuidance(members: FamilyMember[]) {
  return members
    .map((member) => ({
      memberId: member.id,
      displayName: member.displayName,
      label: getGuidanceLabel(member),
      tips: getMemberFeedingGuidance(member),
    }))
    .filter((item) => item.tips.length > 0)
}
