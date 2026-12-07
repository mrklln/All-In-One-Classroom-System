import Icon from './Icon'
import { C } from '../theme'
import { ACCOUNTS, STUDENTS, SAMPLE_SUBMISSIONS } from '../data'

function entriesFor(activityId, submissions) {
  const studentAccount = ACCOUNTS.find((a) => a.role === 'student')
  const list = [...(SAMPLE_SUBMISSIONS[activityId] || [])]
  const real = submissions[activityId]
  if (real && studentAccount) list.push({ studentId: studentAccount.id, ...real })
  return list
}

export default function ProfessorHome({ account, subjects, activities, submissions, grades, go, openProfessorActivity }) {
  const studentAccount = ACCOUNTS.find((a) => a.role === 'student')
  const roster = [...STUDENTS, { id: studentAccount.id, name: studentAccount.name }]
  const studentName = (id) => roster.find((r) => r.id === id)?.name || 'Student'
  const allEntries = activities.flatMap((a) => entriesFor(a.id, submissions).map((e) => ({ ...e, activity: a })))
  const toGrade = allEntries.filter((e) => !grades[`${e.activity.id}:${e.studentId}`])
  const graded = allEntries.filter((e) => grades[`${e.activity.id}:${e.studentId}`])
  const recent = allEntries.slice(-4).reverse()

  const stats = [
    { label: 'Classes', value: subjects.length, icon: 'book' },
    { label: 'Activities', value: activities.length, icon: 'calendar' },
    { label: 'To grade', value: toGrade.length, icon: 'clipboard' },
    { label: 'Graded', value: graded.length, icon: 'check' },
  ]
  const quick = [
    { label: 'My Classes', sub: 'Open a class', icon: 'book', to: 'subjects' },
    { label: 'Chats', sub: 'Message your classes', icon: 'chat', to: 'chats' },
    { label: 'Profile', sub: 'View your information', icon: 'user', to: 'profile' },
    { label: 'Settings', sub: 'Preferences', icon: 'settings', to: 'settings' },
  ]

  return (
    <div className="p-4 space-y-5">
      <div className="rounded-2xl p-4 flex items-center justify-between" style={{ background: C.card }}>
        <div>
          <h2 className="text-xl font-extrabold" style={{ color: C.dark }}>Welcome, {account.first}!</h2>
          <p className="text-sm font-semibold">Manage your classes and review student work.</p>
        </div>
        <span className="text-4xl" aria-hidden="true">🎓</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl p-3" style={{ background: C.card }}>
            <span style={{ color: C.dark }}><Icon name={s.icon} className="w-6 h-6" /></span>
            <p className="mt-1 text-2xl font-extrabold" style={{ color: C.dark }}>{s.value}</p>
            <p className="text-xs font-semibold">{s.label}</p>
          </div>
        ))}
      </div>

      <h3 className="text-xl font-extrabold" style={{ color: C.dark }}>Quick Access</h3>
      <div className="grid grid-cols-2 gap-3">
        {quick.map((q) => (
          <button key={q.label} onClick={() => go(q.to)} className="btn-3d btn-3d-card rounded-xl p-3 text-left">
            <span style={{ color: C.dark }}><Icon name={q.icon} className="w-7 h-7" /></span>
            <span className="block mt-1 font-extrabold" style={{ color: C.dark }}>{q.label}</span>
            <span className="block text-xs font-semibold">{q.sub}</span>
          </button>
        ))}
      </div>

      <h3 className="text-xl font-extrabold" style={{ color: C.dark }}>Recent Submissions</h3>
      {recent.length === 0 ? (
        <p className="text-sm text-gray-500">No submissions to review yet.</p>
      ) : (
        <div className="space-y-3">
          {recent.map((e) => {
            const grade = grades[`${e.activity.id}:${e.studentId}`]
            return (
              <button key={`${e.activity.id}:${e.studentId}`} onClick={() => openProfessorActivity(e.activity)}
                className="btn-3d btn-3d-card w-full flex items-center gap-3 rounded-xl p-3 text-left">
                <span className="grid place-items-center w-12 h-12 rounded-xl shrink-0 text-black" style={{ background: C.icon }}>
                  <Icon name="doc" className="w-6 h-6" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-bold truncate" style={{ color: C.dark }}>{studentName(e.studentId)}</span>
                  <span className="block text-sm text-gray-600 truncate">{e.activity.title}</span>
                </span>
                <span className="text-xs font-bold" style={{ color: C.dark }}>{grade ? `${grade.score}/${e.activity.points}` : 'To grade'}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
