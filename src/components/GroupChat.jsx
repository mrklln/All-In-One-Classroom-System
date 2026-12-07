import { useState } from 'react'
import Icon from './Icon'
import { C } from '../theme'

export default function GroupChat({ subject, role = 'student', userName = 'You', onSend }) {
  const [text, setText] = useState('')
  const chat = subject.chat || []

  const isSelf = (m) => (role === 'professor' ? m.from === 'prof' : m.from === userName)
  const displayName = (m) => (m.from === 'prof' ? subject.professor.name : m.from)

  const send = () => {
    if (!text.trim()) return
    onSend(subject.code, text.trim(), role === 'professor' ? 'prof' : userName)
    setText('')
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4">
        <h2 className="text-xl font-extrabold">{subject.code}</h2>
        <p className="font-semibold text-gray-500">{subject.name}</p>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {chat.map((m, i) => {
          const self = isSelf(m)
          const name = displayName(m)
          return (
            <div key={`${i}-${m.time}`} className={`flex items-end gap-2 ${self ? 'justify-end' : 'justify-start'}`}>
              {!self && (
                <span className="grid place-items-center w-10 h-10 rounded-full text-white text-lg font-bold shrink-0" style={{ background: C.btn }}>
                  {name.replace('Prof. ', '')[0]}
                </span>
              )}
              <div className={`max-w-[76%] rounded-2xl px-3 py-2 ${self ? 'text-white' : ''}`}
                style={self ? { background: C.btn } : { background: C.card }}>
                {!self && <p className="font-bold text-sm" style={{ color: C.dark }}>{name}</p>}
                <p className="text-sm font-medium">{m.text}</p>
                <p className={`text-[11px] ${self ? 'text-white/80' : 'text-gray-500'}`}>{m.time}</p>
              </div>
            </div>
          )
        })}
      </div>
      <div className="flex items-center gap-2 border-t-2 border-black p-3">
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Type a message..." aria-label="Message"
          className="flex-1 rounded-full bg-gray-200 px-4 py-2.5 text-sm outline-none" />
        <button onClick={send} aria-label="Send message" className="grid place-items-center w-11 h-11 rounded-xl text-white active:scale-95 transition-transform"
          style={{ background: C.mid }}>
          <Icon name="send" className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
