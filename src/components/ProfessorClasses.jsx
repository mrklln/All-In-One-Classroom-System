import Icon from './Icon'
import { C } from '../theme'
import { ACCOUNTS, SAMPLE_SUBMISSIONS } from '../data'

function entriesFor(activityId, submissions) {
  const studentAccount = ACCOUNTS.find((a) => a.role === 'student')
  const list = [...(SAMPLE_SUBMISSIONS[activityId] || [])]
  const real = submissions[activityId]
  if (real && studentAccount) list.push({ studentId: studentAccount.id, ...real })
  return list
}

export default function ProfessorClasses({ subjects, activities, submissions, grades, openClass }) {
  const statsFor = (code) => {
    const list = activities.filter((a) => a.subject === code)
    const pending = list.reduce((sum, a) => {
      const entries = entriesFor(a.id, submissions)
      return sum + entries.filter((e) => !grades[`${a.id}:${e.studentId}`]).length
    }, 0)
    return { activities: list.length, pending }
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-gray-500">
          {subjects.length} {subjects.length === 1 ? 'class' : 'classes'}
        </p>
      </div>

      <div className="space-y-3">
        {subjects.map((s) => {
          const stats = statsFor(s.code)
          return (
            <button key={s.code} onClick={() => openClass(s)} className="btn-3d btn-3d-card w-full rounded-2xl p-3 text-left">
              <span className="flex items-center gap-3">
                <span className="grid place-items-center w-16 h-16 rounded-xl shrink-0 text-black" style={{ background: C.icon }}>
                  <Icon name={s.icon} className="w-9 h-9" />
                </span>
                <span className="flex-1">
                  <span className="block text-xl font-extrabold" style={{ color: C.dark }}>{s.code}</span>
                  <span className="block text-sm font-semibold">{s.name}</span>
                </span>
                <Icon name="go" className="w-6 h-6" />
              </span>
              <span className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-white px-3 py-1.5">{stats.activities} activities</span>
                <span className="rounded-full px-3 py-1.5 text-white" style={{ background: stats.pending ? C.mid : C.btn }}>
                  {stats.pending ? `${stats.pending} to grade` : 'Up to date'}
                </span>
              </span>
            </button>
          )
        })}
        {subjects.length === 0 && (
          <p className="text-center text-gray-500 py-8">No classes assigned yet.</p>
        )}
      </div>
    </div>
  )
}
