import { atTime, dayKey, daysAgo } from './dates'

export const doseKey = (date, medId, time) => `${dayKey(date)}|${medId}|${time}`

// Status: taken, skipped, missed (over 1 hour late), due, upcoming
export function dosesFor(date, medicines, log, now) {
  return medicines
    .flatMap((med) => med.times.map((time) => ({ med, time, key: doseKey(date, med.id, time), when: atTime(date, time) })))
    .filter((d) => log[d.key] || d.when >= new Date(d.med.createdAt))
    .map((d) => {
      const late = now - d.when
      const status = log[d.key] || (late > 3600000 ? 'missed' : late >= 0 ? 'due' : 'upcoming')
      return { ...d, status }
    })
    .sort((a, b) => a.when - b.when)
}

export const history = (days, medicines, log, now) =>
  Array.from({ length: days }, (_, i) => dosesFor(daysAgo(i, now), medicines, log, now)
    .filter((d) => ['taken', 'skipped', 'missed'].includes(d.status))
    .reverse()).flat()
