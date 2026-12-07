import { useEffect, useState } from 'react'
import Icon from '../components/Icon'
import { C } from '../theme'
import { ACCOUNTS } from '../data'

const ROLES = ['student', 'professor']

export default function Login({ onSuccess, prefill }) {
  const [role, setRole] = useState(prefill?.role || 'student')
  const [id, setId] = useState(prefill?.email || '')
  const [pw, setPw] = useState(prefill?.password || '')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [note, setNote] = useState('')
  const [matched, setMatched] = useState(null)

  useEffect(() => {
    if (!matched) return
    const onKey = (e) => { if (e.key === 'Escape') setMatched(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [matched])

  const chooseRole = (next) => {
    setRole(next)
    setId('')
    setPw('')
    setError('')
    setNote('')
  }

  const submit = () => {
    if (!id.trim() || !pw.trim()) return setError('Enter your ID or email and your password.')
    const account = ACCOUNTS.find((a) => (
      a.role === role
      && (a.id.toLowerCase() === id.trim().toLowerCase() || a.email.toLowerCase() === id.trim().toLowerCase())
      && a.password === pw
    ))
    if (!account) return setError(`Those credentials do not match a ${role} account.`)
    setError('')
    setNote('')
    setMatched(account)
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 relative">
      <span style={{ color: '#0a7d0a' }}><Icon name="cap" className="w-24 h-24" /></span>
      <h1 className="mt-2 text-2xl font-extrabold text-center leading-tight">All-In-One<br />Classroom System</h1>

      <div className="mt-6 flex w-full rounded-full bg-gray-200 p-1" role="tablist" aria-label="Account type">
        {ROLES.map((r) => (
          <button key={r} type="button" role="tab" aria-selected={role === r} onClick={() => chooseRole(r)}
            className="flex-1 rounded-full py-2 text-sm font-bold capitalize transition-colors"
            style={{ background: role === r ? C.mid : 'transparent', color: role === r ? '#fff' : 'var(--c-text)' }}>
            {r}
          </button>
        ))}
      </div>

      <label className="mt-5 w-full flex items-center gap-2 rounded-full bg-gray-200 px-4 py-2.5">
        <Icon name="user" className="w-4 h-4 text-gray-600" />
        <input value={id} onChange={(e) => setId(e.target.value)} placeholder="ID Number or School Email"
          aria-label="ID number or school email" autoComplete="username"
          className="flex-1 bg-transparent outline-none text-sm" />
      </label>
      <label className="w-full flex items-center gap-2 rounded-full bg-gray-200 px-4 py-2.5 mt-3">
        <Icon name="lock" className="w-4 h-4 text-gray-600" />
        <input value={pw} onChange={(e) => setPw(e.target.value)} type={show ? 'text' : 'password'} placeholder="Password"
          aria-label="Password" autoComplete="current-password"
          onKeyDown={(e) => e.key === 'Enter' && submit()} className="flex-1 bg-transparent outline-none text-sm" />
        <button onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} type="button"
          className="grid place-items-center w-8 h-8 -mr-1">
          <Icon name={show ? 'eyeOff' : 'eye'} className="w-4 h-4 text-gray-600" />
        </button>
      </label>

      {error && <p className="mt-3 text-sm text-red-700 text-center" role="alert">{error}</p>}

      <button onClick={submit} className="btn-3d btn-3d-dark mt-5 rounded-full px-12 py-3 text-sm font-bold text-white">LOGIN</button>
      <button type="button" onClick={() => setNote('Password reset is not available in this prototype.')}
        className="mt-4 text-xs font-semibold underline text-gray-600 hover:opacity-70 transition-opacity">Forgot Password?</button>
      {note && <p className="mt-2 text-xs text-gray-500 text-center">{note}</p>}

      {matched && (
        <div className="absolute inset-0 grid place-items-center bg-black/40 px-8">
          <div role="dialog" aria-modal="true" aria-labelledby="login-success-title"
            className="w-full rounded-3xl bg-white p-6 text-center shadow-xl">
            <span className="mx-auto grid place-items-center w-14 h-14 rounded-full text-white" style={{ background: C.mid }}>
              <Icon name="check" className="w-8 h-8" />
            </span>
            <p id="login-success-title" className="mt-3 text-lg font-bold" style={{ color: C.dark }}>Login Successful</p>
            <p className="text-gray-600">Welcome back, {matched.first}!</p>
            <p className="text-xs font-semibold capitalize text-gray-500">Signed in as {matched.role}</p>
            <button onClick={() => onSuccess(matched)} className="btn-3d btn-3d-dark mt-5 w-full rounded-full py-3 font-bold text-white">
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
