import { history } from '../lib/doses'

export default function History({ data, now, query }) {
  const all = history(30, data.medicines, data.log, now)
  const taken = all.filter((d) => d.status === 'taken').length
  const rows = all.filter((d) => d.med.name.toLowerCase().includes(query))
  return (
    <>
      <h1>History</h1>
      <p>Your doses over the last 30 days</p>
      <div className="stats">
        <div className="card">Adherence<strong>{all.length ? Math.round((taken / all.length) * 100) : 0}%</strong></div>
        <div className="card">Doses taken<strong>{taken} of {all.length}</strong></div>
        <div className="card">Missed or skipped<strong>{all.length - taken}</strong></div>
      </div>
      <div className="card scroll">
        <table>
          <thead><tr><th>Date</th><th>Medicine</th><th>Time</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map((d) => (
              <tr key={d.key}>
                <td><b>{d.when.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</b></td>
                <td>{d.med.name} {d.med.dosage}</td>
                <td>{d.when.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</td>
                <td className={d.status}>{d.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
