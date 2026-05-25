import { z } from 'zod'

export const activityLevels = ['bajo', 'moderado', 'alto'] as const
export const generalGoals = [
  'mantener_habitos',
  'mejorar_energia',
  'alimentacion_balanceada',
  'apoyar_crecimiento',
] as const
export const trainingGoals = [
  'general',
  'hipertrofia',
  'definicion',
  'deficit',
  'superavit',
] as const
export const familyRoles = [
  'adulto',
  'adolescente',
  'nino',
  'adulto_mayor',
  'otro',
] as const
export const specialFeedingNeeds = [
  'vegetariana',
  'evita_lacteos',
  'evita_gluten',
  'textura_suave',
  'indicacion_profesional',
] as const

const safeDisplayText = /^[\p{L}\p{N}\s.'-]+$/u

export const familyProfileSchema = z.object({
  familyName: z
    .string()
    .trim()
    .min(2, 'Escribe al menos 2 caracteres.')
    .max(40, 'Usa 40 caracteres o menos.')
    .regex(safeDisplayText, 'Usa solo letras, numeros, espacios y signos simples.'),
  privacyAccepted: z
    .boolean()
    .refine((value) => value, 'Acepta el aviso etico y de privacidad.'),
})

export const familyMemberSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, 'Escribe al menos 2 caracteres.')
    .max(30, 'Usa 30 caracteres o menos.')
    .regex(safeDisplayText, 'Usa solo letras, numeros, espacios y signos simples.'),
  role: z.enum(familyRoles),
  age: z
    .number('La edad debe ser un numero.')
    .int('La edad debe ser un numero entero.')
    .min(2, 'La edad minima del prototipo es 2 anos.')
    .max(100, 'La edad maxima del prototipo es 100 anos.'),
  weightKg: z
    .number('El peso debe ser un numero.')
    .min(8, 'Usa un peso de 8 kg o mas.')
    .max(250, 'Usa un peso de 250 kg o menos.')
    .optional(),
  activityLevel: z.enum(activityLevels),
  goal: z.enum(generalGoals),
  trainingGoal: z.enum(trainingGoals),
  specialFeeding: z.array(z.enum(specialFeedingNeeds)).max(5),
})

export type FamilyProfileFormValues = z.infer<typeof familyProfileSchema>
export type FamilyMemberFormValues = z.infer<typeof familyMemberSchema>
