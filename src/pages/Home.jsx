import { api } from '../lib/api'
import { dosesFor } from '../lib/doses'
import { daysAgo, time12 } from '../lib/dates'

const MARK = { taken: '✓', missed: '✕', skipped: '–', due: '', upcoming: '' }

export default function Home({ data, now, act, query }) {
  const { medicines, log, profile } = data
  const today = dosesFor(now, medicines, log, now)
  const taken = today.filter((d) => d.status === 'taken').length
  const left = today.filter((d) => d.status === 'due' || d.status === 'upcoming').length
  const pct = today.length ? Math.round((taken / today.length) * 100) : 0
  const hour = now.getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const shown = today.filter((d) => d.med.name.toLowerCase().includes(query))

  return (
    <>
      <p className="date">{now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      <h1>{greeting}, {profile.name.split(' ')[0]}</h1>
      <p>{left ? `You have ${left} ${left === 1 ? 'dose' : 'doses'} left to take today.` : 'No more doses due today.'}</p>
      <div className="stats">
        <div className="card">Total Medicines<strong>{medicines.length}</strong></div>
        <div className="card">Taken Today<strong>{taken} / {today.length}</strong><progress max="100" value={pct} aria-label={`${pct}% taken`} /></div>
      </div>
      <div className="columns">
        <section className="card">
          <h2>Today's Medicines</h2>
          {shown.length === 0 && <p>Nothing to show.</p>}
          {shown.map((d) => (
            <div className="dose" key={d.key}>
              <div><b>{d.med.name}</b><small>{d.med.dosage}{d.med.note && ` · ${d.med.note}`}</small></div>
              <div className="when">{time12(d.time)}<small className={d.status}>{d.status}</small></div>
              <div className="actions">
                {d.status === 'taken' || d.status === 'skipped'
                  ? <button onClick={() => act(api.setDose(d.key, null))}>Undo</button>
                  : <>
                      <button className="primary" onClick={() => act(api.setDose(d.key, 'taken'))}>Taken</button>
                      <button onClick={() => act(api.setDose(d.key, 'skipped'))}>Skip</button>
                    </>}
              </div>
            </div>
          ))}
        </section>
        <section className="card">
          <h2>Weekly activity</h2>
          {[6, 5, 4, 3, 2, 1, 0].map((n) => {
            const date = daysAgo(n, now)
            return (
              <div className="week" key={n}>
                <b>{date.toLocaleDateString('en-IN', { weekday: 'short' })}</b>
                {dosesFor(date, medicines, log, now).map((d) => (
                  <i key={d.key} className={`box ${d.status}`} role="img" aria-label={`${d.med.name}: ${d.status}`} title={`${d.med.name}: ${d.status}`}>{MARK[d.status]}</i>
                ))}
              </div>
            )
          })}
          <small>✓ Taken · ✕ Missed · – Skipped · Empty: not taken yet</small>
        </section>
      </div>
    </>
  )
}
