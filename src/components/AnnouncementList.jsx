import { C } from '../theme'

export default function AnnouncementList({ items = [], limit }) {
  const list = typeof limit === 'number' ? items.slice(0, limit) : items
  if (!list.length) {
    return <p className="text-sm text-gray-500">No announcements yet.</p>
  }
  return (
    <div className="space-y-2">
      {list.map((a, i) => (
        <div
          key={a.id ?? i}
          className="flex items-center justify-between rounded-xl p-3 bg-white shadow-sm"
        >
          <div>
            <p className="font-semibold text-sm" style={{ color: C.dark }}>
              {a.title}
            </p>
            {a.due && <p className="text-xs text-gray-500">Posted {a.due}</p>}
          </div>
          <span className="text-gray-400" aria-hidden="true">›</span>
        </div>
      ))}
    </div>
  )
}
