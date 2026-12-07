import { ACCOUNTS, SUBJECTS } from '../data'

function accessLabel(account) {
  if (account.role === 'student') return 'All subjects'
  const subject = SUBJECTS.find((s) => s.professorId === account.id)
  return subject ? `${subject.code} — ${subject.name}` : 'Assigned class'
}

export default function DemoAccountsPanel({ onPick }) {
  const groups = [
    { label: 'Student', role: 'student' },
    { label: 'Professors', role: 'professor' },
  ]

  return (
    <aside className="w-full max-w-97.5 lg:w-80 rounded-2xl border border-gray-300 bg-white p-4 text-sm text-gray-800 shadow-sm self-start">
      <p className="text-xs font-bold uppercase tracking-wide text-gray-500">Demo reference</p>
      <h2 className="text-lg font-extrabold text-gray-900">Demo Accounts</h2>
      <p className="mt-1 text-xs text-gray-500">Click an account to fill the login form.</p>

      <div className="mt-4 space-y-4">
        {groups.map((group) => (
          <section key={group.role}>
            <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500">{group.label}</h3>
            <div className="mt-2 space-y-2">
              {ACCOUNTS.filter((a) => a.role === group.role).map((account) => (
                <button key={account.id} type="button" onClick={() => onPick(account)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-left hover:bg-gray-100 transition-colors">
                  <span className="block font-bold text-gray-900">{account.name}</span>
                  <span className="block text-xs text-gray-600">{account.email}</span>
                  <span className="block text-xs text-gray-600">Password: <span className="font-mono">{account.password}</span></span>
                  <span className="mt-1 block text-xs font-semibold text-green-800">{accessLabel(account)}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </aside>
  )
}
