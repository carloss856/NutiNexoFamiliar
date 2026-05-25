import type {
  ActivityLevel,
  FamilyRole,
  GeneralGoal,
  SpecialFeedingNeed,
  TrainingGoal,
} from '../domain/types'

export const activityLevelOptions: Array<{
  value: ActivityLevel
  label: string
  description: string
}> = [
  {
    value: 'bajo',
    label: 'Bajo',
    description: 'Rutina tranquila o poco movimiento diario.',
  },
  {
    value: 'moderado',
    label: 'Moderado',
    description: 'Camina, estudia, trabaja o se mueve con frecuencia.',
  },
  {
    value: 'alto',
    label: 'Alto',
    description: 'Entrena, trabaja fisicamente o pasa mucho tiempo activo.',
  },
]

export const goalOptions: Array<{
  value: GeneralGoal
  label: string
}> = [
  { value: 'mantener_habitos', label: 'Mantener habitos' },
  { value: 'mejorar_energia', label: 'Mejorar energia' },
  { value: 'alimentacion_balanceada', label: 'Alimentacion balanceada' },
  { value: 'apoyar_crecimiento', label: 'Apoyar crecimiento' },
]

export const trainingGoalOptions: Array<{
  value: TrainingGoal
  label: string
  description: string
}> = [
  {
    value: 'general',
    label: 'General',
    description: 'Balance familiar sin enfoque deportivo especifico.',
  },
  {
    value: 'hipertrofia',
    label: 'Hipertrofia',
    description: 'Subir masa muscular con proteina alta y energia suficiente.',
  },
  {
    value: 'definicion',
    label: 'Definicion',
    description: 'Bajar grasa cuidando masa muscular; mas proteina y menos harinas.',
  },
  {
    value: 'deficit',
    label: 'Deficit',
    description: 'Bajada de peso con proteina alta y harinas moderadas.',
  },
  {
    value: 'superavit',
    label: 'Superavit',
    description: 'Subida de peso con energia extra, proteina y grasas saludables.',
  },
]

export const roleOptions: Array<{
  value: FamilyRole
  label: string
}> = [
  { value: 'adulto', label: 'Adulto' },
  { value: 'adolescente', label: 'Adolescente' },
  { value: 'nino', label: 'Nino/a' },
  { value: 'adulto_mayor', label: 'Adulto mayor' },
  { value: 'otro', label: 'Otro' },
]

export const specialFeedingOptions: Array<{
  value: SpecialFeedingNeed
  label: string
  description: string
}> = [
  {
    value: 'vegetariana',
    label: 'Vegetariana',
    description: 'Priorizar legumbres, huevos o lacteos si la familia los usa.',
  },
  {
    value: 'evita_lacteos',
    label: 'Evita lacteos',
    description: 'Mostrar alternativas sin leche ni queso.',
  },
  {
    value: 'evita_gluten',
    label: 'Evita gluten',
    description: 'Priorizar arroz, yuca, papa, maiz y platano.',
  },
  {
    value: 'textura_suave',
    label: 'Textura suave',
    description: 'Sopas, pures, papillas y alimentos blandos.',
  },
  {
    value: 'indicacion_profesional',
    label: 'Indicacion profesional',
    description: 'Recordatorio para seguir lo indicado por su especialista.',
  },
]
