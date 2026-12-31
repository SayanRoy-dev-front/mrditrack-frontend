// The only file that knows where data lives.
import { sampleData } from './sample'

const BASE = import.meta.env.VITE_API_URL
const KEY = 'meditrack-v1'

const local = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (saved) return saved
  } catch { /* storage blocked or corrupt */ }
  const fresh = sampleData()
  save(fresh)
  return fresh
}
const save = (data) => { try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* ignore */ } }
const update = (change) => { const data = local(); change(data); save(data) }

async function http(path, method = 'GET', body) {
  const res = await fetch(BASE + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) throw new Error(`Server error ${res.status}`)
  return res.status === 204 ? null : res.json()
}

export const api = BASE ? {
  load: async () => {
    const [medicines, log, profile] = await Promise.all([http('/api/medicines'), http('/api/doses'), http('/api/profile')])
    return { medicines, log, profile }
  },
  addMedicine: (med) => http('/api/medicines', 'POST', med),
  removeMedicine: (id) => http(`/api/medicines/${id}`, 'DELETE'),
  setDose: (key, status) => http('/api/doses', 'PUT', { key, status }),
  saveProfile: (profile) => http('/api/profile', 'PUT', profile),
} : {
  load: async () => local(),
  addMedicine: async (med) => update((d) => d.medicines.push({ ...med, id: crypto.randomUUID(), createdAt: new Date().toISOString() })),
  removeMedicine: async (id) => update((d) => { d.medicines = d.medicines.filter((m) => m.id !== id) }),
  setDose: async (key, status) => update((d) => { if (status) d.log[key] = status; else delete d.log[key] }),
  saveProfile: async (profile) => update((d) => { d.profile = profile }),
}
