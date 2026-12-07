import { useState } from 'react'
import Icon from './Icon'
import { C } from '../theme'

export default function GroupChat({ subject }) {
  const [msgs, setMsgs] = useState(
    subject.chat.map((m, i) => ({
      id: i + 1,
      name: m.from === 'prof' ? subject.professor.name : m.from,
      text: m.text,
      time: m.time,
      self: false,
    }))
  )
  const [text, setText] = useState('')
  const send = () => {
    if (!text.trim()) return
    const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    setMsgs([...msgs, { id: Date.now(), name: 'You', text: text.trim(), time, self: true }])
    setText('')
  }
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4">
        <h2 className="text-xl font-extrabold">{subject.code}</h2>
        <p className="font-semibold text-gray-500">{subject.name}</p>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {msgs.map((m) => (
          <div key={m.id} className={`flex items-end gap-2 ${m.self ? 'justify-end' : 'justify-start'}`}>
            {!m.self && (
              <span className="grid place-items-center w-10 h-10 rounded-full text-white text-lg font-bold shrink-0" style={{ background: C.btn }}>
                {m.name.replace('Prof. ', '')[0]}
              </span>
            )}
            <div className={`max-w-[76%] rounded-2xl px-3 py-2 ${m.self ? 'text-white' : ''}`}
              style={m.self ? { background: C.btn } : { background: C.card }}>
              {!m.self && <p className="font-bold text-sm" style={{ color: C.dark }}>{m.name}</p>}
              <p className="text-sm font-medium">{m.text}</p>
              <p className={`text-[11px] ${m.self ? 'text-white/80' : 'text-gray-500'}`}>{m.time}</p>
            </div>
          </div>
        ))}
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
