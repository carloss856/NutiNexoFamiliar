import { zodResolver } from '@hookform/resolvers/zod'
import { Save } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import {
  familyProfileSchema,
  type FamilyProfileFormValues,
} from '../../domain/validationSchemas'
import { localPrivacyMessage } from '../../utils/privacy'
import { Button } from '../../components/Button'

type FamilyProfileFormProps = {
  familyName: string
  privacyAccepted: boolean
  onSubmit: (values: FamilyProfileFormValues) => void
}

export function FamilyProfileForm({
  familyName,
  privacyAccepted,
  onSubmit,
}: FamilyProfileFormProps) {
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<FamilyProfileFormValues>({
    resolver: zodResolver(familyProfileSchema),
    defaultValues: { familyName, privacyAccepted },
  })

  useEffect(() => {
    reset({ familyName, privacyAccepted })
  }, [familyName, privacyAccepted, reset])

  return (
    <form
      className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div>
        <label className="text-sm font-bold text-cacao-900" htmlFor="familyName">
          Nombre familiar referencial
        </label>
        <input
          className="mt-2 min-h-12 w-full rounded-2xl border border-cacao-900/10 bg-white px-4 text-base text-cacao-900 shadow-inner shadow-stone-100"
          id="familyName"
          placeholder="Ej. Familia Garcia"
          {...register('familyName')}
        />
        {errors.familyName && (
          <p className="mt-2 text-sm font-semibold text-red-700">
            {errors.familyName.message}
          </p>
        )}
      </div>

      <label className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm leading-6 text-emerald-950">
        <input
          className="mt-1 h-5 w-5 rounded border-emerald-300 accent-emerald-700"
          type="checkbox"
          {...register('privacyAccepted')}
        />
        <span>
          Acepto que esta es una guia educativa y que los datos se guardan solo
          localmente. {localPrivacyMessage}
        </span>
      </label>
      {errors.privacyAccepted && (
        <p className="mt-2 text-sm font-semibold text-red-700">
          {errors.privacyAccepted.message}
        </p>
      )}

      <Button
        className="mt-4 w-full sm:w-auto"
        disabled={isSubmitting}
        icon={<Save aria-hidden="true" size={18} />}
        type="submit"
      >
        Guardar perfil
      </Button>
    </form>
  )
}
