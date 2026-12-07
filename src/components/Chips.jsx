import { C } from '../theme'

const OPTIONS = ['All', 'Quizzes', 'Assignments', 'Projects']

export default function Chips({ filter, setFilter }) {
  return (
    <div className="flex gap-2 overflow-x-auto py-3">
      {OPTIONS.map((opt) => {
        const active = opt === filter
        return (
          <button
            key={opt}
            onClick={() => setFilter(opt)}
            aria-pressed={active}
            className={`btn-3d ${active ? 'btn-3d-mid' : 'btn-3d-card'} inline-flex items-center justify-center px-4 min-h-11 rounded-full text-sm font-semibold whitespace-nowrap`}
            style={{
              color: active ? '#fff' : C.dark,
            }}
          >
            {opt}
          </button>
        )
      })}
    </div>
  )
}
