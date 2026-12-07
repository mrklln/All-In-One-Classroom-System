import { useEffect, useState } from 'react'
import { C } from '../theme'

export default function GradeDialog({ studentName, max, initial, onCancel, onSave }) {
  const [score, setScore] = useState(initial?.score ?? '')
  const [feedback, setFeedback] = useState(initial?.feedback ?? '')
  const [error, setError] = useState('')

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onCancel() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  const submit = () => {
    const value = Number(score)
    if (score === '' || Number.isNaN(value) || value < 0 || value > max) {
      return setError(`Enter a score between 0 and ${max}.`)
    }
    setError('')
    onSave({ score: value, feedback: feedback.trim() })
  }

  return (
    <div className="absolute inset-0 z-40 grid place-items-center bg-black/40 px-6" role="dialog" aria-modal="true" aria-labelledby="grade-title">
      <div className="w-full rounded-3xl bg-white p-6 shadow-xl outline-none">
        <h2 id="grade-title" className="text-lg font-extrabold" style={{ color: C.dark }}>Grade submission</h2>
        <p className="mt-1 text-sm text-gray-600">{studentName}</p>

        <label className="mt-4 block">
          <span className="text-sm font-bold">Score (out of {max})</span>
          <input value={score} onChange={(e) => setScore(e.target.value)} type="number" min="0" max={max}
            aria-label="Score" className="mt-1 w-full rounded-xl bg-gray-200 px-4 py-2 outline-none" />
        </label>

        <label className="mt-3 block">
          <span className="text-sm font-bold">Feedback (optional)</span>
          <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} rows={3}
            aria-label="Feedback" className="mt-1 w-full rounded-xl bg-gray-200 p-3 text-sm outline-none" />
        </label>

        {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}

        <div className="mt-5 flex gap-3">
          <button onClick={onCancel} className="btn-3d btn-3d-card flex-1 rounded-xl py-3 font-bold" style={{ color: C.dark }}>Cancel</button>
          <button onClick={submit} className="btn-3d btn-3d-mid flex-1 rounded-xl py-3 font-bold text-white">Save grade</button>
        </div>
      </div>
    </div>
  )
}
