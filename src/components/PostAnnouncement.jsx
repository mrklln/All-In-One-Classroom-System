import { useState } from 'react'
import { C } from '../theme'

export default function PostAnnouncement({ subject, onPost, go, toast }) {
  const [title, setTitle] = useState('')
  const [due, setDue] = useState('')
  const [error, setError] = useState('')

  const submit = () => {
    if (!title.trim()) return setError('Add a title for the announcement.')
    setError('')
    const posted = due.trim() || new Date().toLocaleDateString([], { month: 'short', day: 'numeric' })
    onPost(subject.code, { title: title.trim(), due: posted })
    toast('Announcement posted')
    go('prof-class')
  }

  return (
    <div className="p-4 space-y-3">
      <p className="text-sm font-semibold text-gray-500">For {subject.code} · {subject.name}</p>

      <label className="block">
        <span className="font-bold">Title <span className="text-red-700">*</span></span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Quiz moved to Monday"
          aria-label="Announcement title" className="mt-1 w-full rounded-xl bg-gray-100 px-4 py-2.5 text-sm outline-none" />
      </label>

      <label className="block">
        <span className="font-bold">Posted date</span>
        <input value={due} onChange={(e) => setDue(e.target.value)} placeholder="Leave blank for today"
          aria-label="Posted date" className="mt-1 w-full rounded-xl bg-gray-100 px-4 py-2.5 text-sm outline-none" />
      </label>

      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}

      <div className="space-y-2 pt-1">
        <button onClick={submit} className="btn-3d btn-3d-mid w-full rounded-xl py-3 font-bold text-white">Post Announcement</button>
        <button onClick={() => go('prof-class')} className="btn-3d btn-3d-card w-full rounded-xl py-3 font-bold" style={{ color: C.dark }}>Cancel</button>
      </div>
    </div>
  )
}
