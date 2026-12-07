import { useState } from 'react'
import { C } from '../theme'

const TYPES = ['Quizzes', 'Assignments', 'Projects']

export default function CreateActivity({ subject, onCreate, go, toast }) {
  const [title, setTitle] = useState('')
  const [type, setType] = useState('Assignments')
  const [due, setDue] = useState('')
  const [points, setPoints] = useState('50')
  const [description, setDescription] = useState('')
  const [steps, setSteps] = useState('')
  const [error, setError] = useState('')

  const submit = () => {
    if (!title.trim() || !due.trim()) return setError('Add a title and a due date.')
    setError('')
    onCreate({ subjectCode: subject.code, title, type, due, points, description, steps })
    toast('Activity created')
    go('prof-class')
  }

  return (
    <div className="p-4 space-y-3">
      <p className="text-sm font-semibold text-gray-500">For {subject.code} · {subject.name}</p>

      <label className="block">
        <span className="font-bold">Title <span className="text-red-700">*</span></span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Activity 4 - Quiz"
          aria-label="Activity title" className="mt-1 w-full rounded-xl bg-gray-100 px-4 py-2.5 text-sm outline-none" />
      </label>

      <label className="block">
        <span className="font-bold">Type</span>
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Activity type"
          className="mt-1 w-full rounded-xl bg-gray-100 px-4 py-2.5 text-sm outline-none">
          {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </label>

      <div className="flex gap-3">
        <label className="block flex-1">
          <span className="font-bold">Due date <span className="text-red-700">*</span></span>
          <input value={due} onChange={(e) => setDue(e.target.value)} placeholder="Sep. 30"
            aria-label="Due date" className="mt-1 w-full rounded-xl bg-gray-100 px-4 py-2.5 text-sm outline-none" />
        </label>
        <label className="block w-28">
          <span className="font-bold">Points</span>
          <input value={points} onChange={(e) => setPoints(e.target.value)} type="number" min="0"
            aria-label="Points" className="mt-1 w-full rounded-xl bg-gray-100 px-4 py-2.5 text-sm outline-none" />
        </label>
      </div>

      <label className="block">
        <span className="font-bold">Description</span>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3}
          placeholder="What should students do?" aria-label="Description"
          className="mt-1 w-full rounded-xl bg-gray-100 p-3 text-sm outline-none" />
      </label>

      <label className="block">
        <span className="font-bold">Steps</span>
        <textarea value={steps} onChange={(e) => setSteps(e.target.value)} rows={4}
          placeholder="One step per line" aria-label="Steps"
          className="mt-1 w-full rounded-xl bg-gray-100 p-3 text-sm outline-none" />
        <span className="block text-xs text-gray-500">Put each step on its own line.</span>
      </label>

      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}

      <div className="space-y-2 pt-1">
        <button onClick={submit} className="btn-3d btn-3d-mid w-full rounded-xl py-3 font-bold text-white">Create Activity</button>
        <button onClick={() => go('prof-class')} className="btn-3d btn-3d-card w-full rounded-xl py-3 font-bold" style={{ color: C.dark }}>Cancel</button>
      </div>
    </div>
  )
}
