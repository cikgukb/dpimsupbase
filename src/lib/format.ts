export function formatDate(date: string) {
  return new Intl.DateTimeFormat('ms-MY', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatTime(date: string) {
  return new Intl.DateTimeFormat('ms-MY', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(date))
}

export function formatMoney(value = 0) {
  return new Intl.NumberFormat('ms-MY', {
    style: 'currency',
    currency: 'MYR',
    maximumFractionDigits: 0,
  }).format(value)
}
