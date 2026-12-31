const pad = (n) => String(n).padStart(2, '0')
export const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const daysAgo = (n, from = new Date()) => new Date(from.getFullYear(), from.getMonth(), from.getDate() - n)
export const atTime = (date, hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m)
}
export const time12 = (hhmm) =>
  atTime(new Date(), hhmm).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase()
