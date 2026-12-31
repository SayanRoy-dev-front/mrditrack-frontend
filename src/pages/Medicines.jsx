import { api } from '../lib/api'
import { time12 } from '../lib/dates'

export default function Medicines({ data, act, query }) {
  const list = data.medicines.filter((m) => m.name.toLowerCase().includes(query))
  return (
    <>
      <h1>My Medicines</h1>
      <p>{data.medicines.length} medicines in your plan.</p>
      <div className="card scroll">
        <table>
          <thead><tr><th>Medicine</th><th>Dosage</th><th>Times</th><th>Refills</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {list.map((m) => (
              <tr key={m.id}>
                <td><b>{m.name}</b></td><td>{m.dosage}</td>
                <td>{m.times.length ? m.times.map(time12).join(', ') : 'When needed'}</td>
                <td>{m.refills}</td>
                <td><span className={m.refills <= 1 ? 'pill warn' : 'pill'}>{m.refills <= 1 ? 'Refill soon' : 'Active'}</span></td>
                <td><button onClick={() => confirm(`Delete ${m.name}? Its history will be hidden too.`) && act(api.removeMedicine(m.id))}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
