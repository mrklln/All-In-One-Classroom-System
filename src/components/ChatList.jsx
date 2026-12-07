import Icon from './Icon'
import { C } from '../theme'

export default function ChatList({ openChat, subjects }) {
  return (
    <div className="p-4">
      <div className="mt-1 space-y-3">
        {subjects.map((s) => {
          const last = s.chat[s.chat.length - 1]
          return (
            <button key={s.code} onClick={() => openChat(s)}
              className="btn-3d btn-3d-card w-full flex items-center gap-3 rounded-xl p-3 text-left">
              <span className="grid place-items-center w-12 h-12 rounded-xl shrink-0 text-black" style={{ background: C.icon }}>
                <Icon name={s.icon} className="w-7 h-7 text-black" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-bold" style={{ color: C.dark }}>{s.code}</span>
                <span className="block text-sm text-gray-600 truncate">{last?.text}</span>
              </span>
              <span className="text-xs text-gray-500">{last?.time}</span>
            </button>
          )
        })}
        {subjects.length === 0 && (
          <p className="text-center text-gray-500 py-8">No group chats yet.</p>
        )}
      </div>
    </div>
  )
}
