import Icon from './Icon'
import { C } from '../theme'
import { TABS_BY_ROLE, TAB_OF_BY_ROLE } from '../data'

export default function BottomNav({ screen, go, role = 'student' }) {
  const tabs = TABS_BY_ROLE[role] || TABS_BY_ROLE.student
  const active = (TAB_OF_BY_ROLE[role] || TAB_OF_BY_ROLE.student)[screen]
  return (
    <nav className="flex justify-around border-t-[3px] border-black bg-white py-1">
      {tabs.map((t) => (
        <button key={t.id} onClick={() => go(t.id)} aria-current={active === t.id ? 'page' : undefined}
          className="flex flex-col items-center justify-center gap-0.5 px-3 min-h-11 text-xs font-semibold"
          style={{ color: active === t.id ? C.dark : 'var(--c-text)' }}>
          <Icon name={t.icon} className="w-6 h-6" />
          {t.label}
        </button>
      ))}
    </nav>
  )
}
