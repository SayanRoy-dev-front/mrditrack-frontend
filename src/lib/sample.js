import { dayKey, daysAgo } from './dates'

export function sampleData() {
  const createdAt = daysAgo(30).toISOString()
  const med = (id, name, dosage, times, refills, note = '') => ({ id, name, dosage, times, refills, note, createdAt })
  const medicines = [
    med('m1', 'Omeprazole', '20 mg', ['07:30'], 0, 'Before breakfast'),
    med('m2', 'Vitamin D3', '1000 IU', ['09:00'], 5),
    med('m3', 'Metformin', '500 mg', ['13:30'], 4, 'With meals'),
    med('m4', 'Atorvastatin', '20 mg', ['20:00'], 1),
    med('m5', 'Cetirizine', '10 mg', ['21:30'], 3),
    med('m6', 'Ibuprofen', '400 mg', [], 2, 'When needed for pain'),
  ]
  const log = {}
  for (let i = 1; i <= 30; i++) {
    medicines.forEach((m, j) => m.times.forEach((t) => {
      if ((i * 7 + j * 3) % 17 !== 0) log[`${dayKey(daysAgo(i))}|${m.id}|${t}`] = 'taken'
    }))
  }
  const profile = {
    name: 'Tukai Roy', city: 'Kolkata, West Bengal', phone: '+91 98765 43210', email: 'tukai.roy@example.com',
    emergency: 'Riya Roy · +91 98765 00000', dob: '14 March 1984', blood: 'B positive', allergies: 'Penicillin',
    body: '172 cm · 68 kg', pharmacy: 'City Care Pharmacy, Park Street', doctor: 'Dr. Meera Sen, General Physician',
    remindBefore: 10,
  }
  return { medicines, log, profile }
}
