export const localPrivacyMessage =
  'Tus datos se guardan solo en este dispositivo para que puedas volver al perfil sin empezar de cero.'

export function clearPersistedFamilyData() {
  localStorage.removeItem('nutinexo-family-store')
}
