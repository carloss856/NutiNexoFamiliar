export function formatNumber(value: number) {
  return new Intl.NumberFormat('es-VE', {
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatLiters(value: number) {
  return new Intl.NumberFormat('es-VE', {
    maximumFractionDigits: 1,
    minimumFractionDigits: value % 1 === 0 ? 0 : 1,
  }).format(value)
}

export function createId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}
