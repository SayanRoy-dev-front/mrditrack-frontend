import { useState } from 'react'
import { api } from '../lib/api'

const FIELDS = { name: 'Name', city: 'City', phone: 'Phone', email: 'Email', emergency: 'Emergency contact', dob: 'Date of birth', blood: 'Blood group', allergies: 'Allergies', body: 'Height and weight', pharmacy: 'Preferred pharmacy', doctor: 'Doctor' }

export default function Profile({ data, act }) {
  const [form, setForm] = useState(data.profile)
  const [saved, setSaved] = useState(false)
  const set = (k, v) => { setForm({ ...form, [k]: v }); setSaved(false) }
  const submit = async (e) => { e.preventDefault(); await act(api.saveProfile(form)); setSaved(true) }
  return (
    <>
      <h1>My Profile</h1>
      <p>Your details and reminder settings</p>
      <form className="card grid" onSubmit={submit}>
        {Object.entries(FIELDS).map(([k, label]) => (
          <label key={k}>{label}<input value={form[k]} required={k === 'name'} onChange={(e) => set(k, e.target.value)} /></label>
        ))}
        <label>Remind me before each dose
          <select value={form.remindBefore} onChange={(e) => set('remindBefore', Number(e.target.value))}>
            {[0, 5, 10, 15, 30].map((n) => <option key={n} value={n}>{n} minutes</option>)}
          </select>
        </label>
        <div>
          <button className="primary">Save</button>
          {'Notification' in window && <button type="button" onClick={() => Notification.requestPermission()}>Allow notifications</button>}
          {saved && <span> Saved</span>}
          <p><small>Reminders work only while MediTrack is open.</small></p>
        </div>
      </form>
    </>
  )
}
