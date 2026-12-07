import { useState } from 'react'
import Icon from './Icon'

export default function ProfessorProfile({ account, onSave, go, logout, toast }) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(account.name)
  const [email, setEmail] = useState(account.email)

  const save = () => {
    const trimmed = name.trim() || account.name
    const first = trimmed.replace(/^Prof\.?\s*/i, '').split(' ')[0] || account.first
    onSave({ ...account, name: trimmed, first, email: email.trim() })
    setName(trimmed)
    setEditing(false)
    toast('Profile saved')
  }

  return (
    <div className="p-6 flex flex-col items-center">
      <span className="grid place-items-center w-36 h-36 rounded-full bg-gray-500 text-white overflow-hidden">
        <Icon name="cap" className="w-20 h-20" />
      </span>

      {editing ? (
        <div className="w-full mt-4 space-y-2">
          <input value={name} onChange={(e) => setName(e.target.value)} aria-label="Name"
            className="w-full rounded-xl bg-gray-200 px-4 py-2 text-center font-bold outline-none" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email"
            className="w-full rounded-xl bg-gray-200 px-4 py-2 text-center outline-none" />
        </div>
      ) : (
        <div className="mt-3 text-center">
          <h2 className="text-2xl font-extrabold">{name}</h2>
          <p className="font-semibold text-gray-500">Professor · {account.id}</p>
        </div>
      )}

      <div className="w-full mt-5 space-y-3">
        <button onClick={editing ? save : () => setEditing(true)}
          className="btn-3d btn-3d-mid w-full flex items-center justify-center gap-3 rounded-xl py-3 font-bold text-white">
          <Icon name={editing ? 'check' : 'edit'} className="w-5 h-5" />{editing ? 'Save Changes' : 'Edit Profile'}
        </button>
        <button onClick={() => go('settings')} className="btn-3d btn-3d-card w-full flex items-center justify-center gap-3 rounded-xl py-3 font-bold">
          <Icon name="settings" className="w-5 h-5" />Settings
        </button>
        <button onClick={logout} className="btn-3d btn-3d-card w-full flex items-center justify-center gap-3 rounded-xl py-3 font-bold">
          <Icon name="logout" className="w-5 h-5" />Logout
        </button>
      </div>
    </div>
  )
}
