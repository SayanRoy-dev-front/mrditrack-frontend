import { useEffect, useState } from 'react'
import { api } from './lib/api'
import { dosesFor } from './lib/doses'
import { time12 } from './lib/dates'
import Home from './pages/Home.jsx'
import Medicines from './pages/Medicines.jsx'
import History from './pages/History.jsx'
import Profile from './pages/Profile.jsx'
import AddMedicine from './pages/AddMedicine.jsx'

const PAGES = { home: Home, medicines: Medicines, history: History, profile: Profile }
const readPage = () => (PAGES[location.hash.slice(2)] ? location.hash.slice(2) : 'home')

export default function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [page, setPage] = useState(readPage)
  const [query, setQuery] = useState('')
  const [adding, setAdding] = useState(false)
  const [now, setNow] = useState(new Date())
  const [dismissed, setDismissed] = useState([])

  const refresh = () => api.load().then(setData).catch((e) => setError(e.message))
  const act = async (promise) => {
    try { setError(''); await promise; await refresh() } catch (e) { setError(e.message) }
  }

  useEffect(() => {
    refresh()
    const onHash = () => { setPage(readPage()); setQuery('') }
    addEventListener('hashchange', onHash)
    const timer = setInterval(() => setNow(new Date()), 15000)
    return () => { removeEventListener('hashchange', onHash); clearInterval(timer) }
  }, [])

  const alertDose = data && dosesFor(now, data.medicines, data.log, now).find((d) =>
    (d.status === 'due' || (d.status === 'upcoming' && d.when - now <= data.profile.remindBefore * 60000)) &&
    !dismissed.includes(d.key))

  useEffect(() => {
    if (alertDose && 'Notification' in window && Notification.permission === 'granted') {
      try { new Notification('MediTrack', { body: `${alertDose.med.name} at ${time12(alertDose.time)}`, tag: alertDose.key }) } catch { /* some mobile browsers */ }
    }
  }, [alertDose?.key])

  if (!data) return <p className="loading">{error || 'Loading…'}</p>

  const Page = PAGES[page]
  const initials = data.profile.name.split(' ').map((w) => w[0]).join('')
  const props = { data, now, act, query: query.trim().toLowerCase() }

  return (
    <div className="app">
      <aside>
        <div className="logo"><span>+</span> MediTrack</div>
        <nav>
          {Object.keys(PAGES).map((p) => (
            <a key={p} href={`#/${p}`} className={p === page ? 'active' : ''}>{p[0].toUpperCase() + p.slice(1)}</a>
          ))}
        </nav>
      </aside>
      <main>
        <header>
          <input type="search" aria-label="Search medicines" placeholder="Search medicines…" value={query} onChange={(e) => setQuery(e.target.value)} />
          <a className="user" href="#/profile"><span className="avatar">{initials}</span>{data.profile.name}</a>
        </header>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="primary add" onClick={() => setAdding(true)}>+ Add Medicine</button>
        <Page {...props} />
      </main>
      {adding && <AddMedicine allergies={data.profile.allergies} onClose={() => setAdding(false)} onSave={(med) => { setAdding(false); act(api.addMedicine(med)) }} />}
      {alertDose && (
        <div className="reminder" role="alertdialog" aria-label="Medicine reminder">
          <h2>Time for {alertDose.med.name}</h2>
          <p>{alertDose.med.dosage} at {time12(alertDose.time)}</p>
          <button className="primary" onClick={() => act(api.setDose(alertDose.key, 'taken'))}>Mark as taken</button>
          <button onClick={() => setDismissed([...dismissed, alertDose.key])}>Dismiss</button>
        </div>
      )}
    </div>
  )
}
