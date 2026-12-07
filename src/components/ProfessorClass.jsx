import Icon from './Icon'
import Row from './Row'
import AnnouncementList from './AnnouncementList'
import { C } from '../theme'
import { ACCOUNTS, SAMPLE_SUBMISSIONS } from '../data'

function entriesFor(activityId, submissions) {
  const studentAccount = ACCOUNTS.find((a) => a.role === 'student')
  const list = [...(SAMPLE_SUBMISSIONS[activityId] || [])]
  const real = submissions[activityId]
  if (real && studentAccount) list.push({ studentId: studentAccount.id, ...real })
  return list
}

export default function ProfessorClass({ subject, activities, submissions, tab, setTab, go, openProfessorActivity }) {
  const tabs = ['Overview', 'Announcements', 'Activities']
  const countFor = (id) => entriesFor(id, submissions).length

  return (
    <div className="p-4">
      <div className="flex items-center gap-3 rounded-2xl p-3 text-white" style={{ background: C.mid }}>
        <span className="grid place-items-center w-16 h-16 rounded-xl shrink-0" style={{ background: C.icon }}>
          <Icon name={subject.icon} className="w-9 h-9 text-black" />
        </span>
        <div>
          <h2 className="text-xl font-extrabold">{subject.code}</h2>
          <p className="text-sm font-semibold">{subject.name}</p>
        </div>
      </div>

      <div className="flex justify-between mt-4 border-b border-gray-200" role="tablist">
        {tabs.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className="pb-1 text-sm font-bold border-b-[3px] transition-colors"
            style={{ color: tab === t ? C.dark : 'var(--c-muted)', borderColor: tab === t ? C.dark : 'transparent' }}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'Overview' && (
        <div className="mt-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => go('prof-create')} className="btn-3d btn-3d-mid rounded-xl py-3 font-bold text-white">
              <Icon name="clipboard" className="w-6 h-6 mx-auto" />
              <span className="block mt-1 text-sm">Create Activity</span>
            </button>
            <button onClick={() => go('prof-announce')} className="btn-3d btn-3d-card rounded-xl py-3 font-bold" style={{ color: C.dark }}>
              <Icon name="speaker" className="w-6 h-6 mx-auto" />
              <span className="block mt-1 text-sm">Post Announcement</span>
            </button>
          </div>
          <h3 className="font-extrabold" style={{ color: C.dark }}>Announcements</h3>
          <AnnouncementList items={subject.announcements} limit={2} />
        </div>
      )}

      {tab === 'Announcements' && (
        <div className="mt-4 space-y-3">
          <button onClick={() => go('prof-announce')} className="btn-3d btn-3d-mid w-full rounded-xl py-3 font-bold text-white">
            Post Announcement
          </button>
          <AnnouncementList items={subject.announcements} />
        </div>
      )}

      {tab === 'Activities' && (
        <div className="mt-4 space-y-3">
          <button onClick={() => go('prof-create')} className="btn-3d btn-3d-mid w-full rounded-xl py-3 font-bold text-white">
            Create Activity
          </button>
          {activities.map((a) => (
            <Row key={a.id} icon={a.icon} title={a.title}
              sub={`Due: ${a.due} · ${countFor(a.id)} submission${countFor(a.id) === 1 ? '' : 's'}`}
              onClick={() => openProfessorActivity(a)} />
          ))}
          {activities.length === 0 && <p className="text-center text-gray-500 py-4">No activities yet. Tap Create Activity to add one.</p>}
        </div>
      )}
    </div>
  )
}
