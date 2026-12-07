import Icon from './Icon'
import { C } from '../theme'
import { TABS_BY_ROLE } from '../data'

export default function Drawer({ onClose, go, logout, role = 'student' }) {
  const tabs = TABS_BY_ROLE[role] || TABS_BY_ROLE.student
  const item = 'btn-3d btn-3d-card w-full flex items-center gap-3 rounded-xl p-3 font-bold'
  const style = { color: C.dark }
  return (
    <div className="absolute inset-0 z-20 flex bg-black/40" onClick={onClose}>
      <aside className="w-3/4 bg-white p-5 space-y-2" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-extrabold" style={{ color: C.dark }}>{role === 'professor' ? 'Professor Menu' : 'Menu'}</h2>
          <button onClick={onClose} aria-label="Close menu"><Icon name="x" /></button>
        </div>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => go(t.id)} className={item} style={style}>
            <Icon name={t.icon} className="w-5 h-5" />{t.label}
          </button>
        ))}
        {role !== 'professor' && (
          <button onClick={() => go('activities')} className={item} style={style}>
            <Icon name="calendar" className="w-5 h-5" />Activities
          </button>
        )}
        <button onClick={logout} className={item} style={style}>
          <Icon name="logout" className="w-5 h-5" />Logout
        </button>
      </aside>
    </div>
  )
}
