import { useState } from 'react'

// Simple name check only, not a medical interaction checker.
const PENICILLINS = ['penicillin', 'amoxicillin', 'ampicillin', 'cloxacillin', 'piperacillin', 'augmentin']

export default function AddMedicine({ allergies, onClose, onSave }) {
  const [name, setName] = useState('')
  const [dosage, setDosage] = useState('')
  const [times, setTimes] = useState('09:00')
  const [refills, setRefills] = useState(0)
  const [note, setNote] = useState('')
  const risk = /penicillin/i.test(allergies) && PENICILLINS.some((p) => name.toLowerCase().includes(p))

  const submit = (e) => {
    e.preventDefault()
    if (risk && !confirm('Your profile lists a penicillin allergy. Add this medicine anyway?')) return
    const list = [...new Set(times.split(',').map((t) => t.trim()).filter(Boolean))]
    onSave({ name: name.trim(), dosage: dosage.trim(), times: list, refills: Number(refills), note: note.trim() })
  }

  return (
    <div className="overlay">
      <form className="card modal" onSubmit={submit} role="dialog" aria-label="Add medicine" onKeyDown={(e) => e.key === 'Escape' && onClose()}>
        <h2>Add Medicine</h2>
        <label>Name<input autoFocus required pattern=".*\S.*" value={name} onChange={(e) => setName(e.target.value)} /></label>
        {risk && <p className="error" role="alert">Possible allergy conflict: penicillin. Check with your doctor.</p>}
        <label>Dosage<input required placeholder="500 mg" value={dosage} onChange={(e) => setDosage(e.target.value)} /></label>
        <label>Times (24-hour, comma separated; empty if only when needed)
          <input pattern="\s*(([01]\d|2[0-3]):[0-5]\d(\s*,\s*([01]\d|2[0-3]):[0-5]\d)*)?\s*" placeholder="08:00, 20:00" value={times} onChange={(e) => setTimes(e.target.value)} />
        </label>
        <label>Refills left<input type="number" min="0" value={refills} onChange={(e) => setRefills(e.target.value)} /></label>
        <label>Note<input placeholder="With meals" value={note} onChange={(e) => setNote(e.target.value)} /></label>
        <div><button className="primary">Save</button><button type="button" onClick={onClose}>Cancel</button></div>
      </form>
    </div>
  )
}
