import { useState } from 'react'
import Icon from './Icon'
import GradeDialog from './GradeDialog'
import { C } from '../theme'
import { ACCOUNTS, STUDENTS, SAMPLE_SUBMISSIONS } from '../data'

export default function ProfessorActivity({ subject, activity, submissions, grades, onGrade }) {
  const [grading, setGrading] = useState(null)
  const studentAccount = ACCOUNTS.find((a) => a.role === 'student')
  const roster = [...STUDENTS, { id: studentAccount.id, name: studentAccount.name }]
  const sample = SAMPLE_SUBMISSIONS[activity.id] || []

  const entries = roster.map((student) => {
    const sampleSub = sample.find((s) => s.studentId === student.id)
    const realSub = student.id === studentAccount.id ? submissions[activity.id] : null
    return {
      student,
      sub: realSub || sampleSub || null,
      grade: grades[`${activity.id}:${student.id}`],
    }
  })

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3">
        <span className="grid place-items-center w-14 h-14 rounded-xl text-white shrink-0" style={{ background: activity.color }}>
          <Icon name={activity.icon} className="w-8 h-8" />
        </span>
        <div>
          <h2 className="text-xl font-extrabold" style={{ color: C.dark }}>{activity.title}</h2>
          <p className="text-sm text-gray-500">{subject.code} · {activity.type}</p>
        </div>
      </div>

      <div className="flex gap-3 text-sm font-bold">
        <span className="flex-1 rounded-xl p-3" style={{ background: C.card }}>Due<span className="block text-base">{activity.due}, 11:59 PM</span></span>
        <span className="flex-1 rounded-xl p-3" style={{ background: C.card }}>Points<span className="block text-base">{activity.points}</span></span>
      </div>

      <section>
        <h3 className="font-extrabold">Description</h3>
        <p className="text-sm text-gray-700 mt-1">{activity.description}</p>
      </section>
      <section>
        <h3 className="font-extrabold">What to do</h3>
        <ul className="mt-1 list-disc pl-5 text-sm text-gray-700 space-y-1">
          {activity.steps.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      <section>
        <h3 className="font-extrabold" style={{ color: C.dark }}>Student submissions</h3>
        <div className="mt-2 space-y-3">
          {entries.map(({ student, sub, grade }) => (
            <div key={student.id} className="rounded-2xl p-3" style={{ background: C.card }}>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-full text-white font-bold shrink-0" style={{ background: C.btn }}>
                  {student.name[0]}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-bold" style={{ color: C.dark }}>{student.name}</span>
                  {sub ? (
                    <span className="block text-xs text-gray-600 truncate">{sub.fileName} · {sub.time}</span>
                  ) : (
                    <span className="block text-xs font-semibold text-gray-500">Not submitted</span>
                  )}
                </span>
                {grade ? (
                  <span className="rounded-full px-2 py-0.5 text-xs font-bold text-white" style={{ background: C.btn }}>
                    {grade.score}/{activity.points}
                  </span>
                ) : sub ? (
                  <span className="rounded-full px-2 py-0.5 text-xs font-bold bg-amber-100 text-amber-800">To grade</span>
                ) : null}
              </div>
              {sub && (
                <button onClick={() => setGrading({ student, grade })}
                  className="btn-3d btn-3d-mid mt-3 w-full rounded-xl py-2 font-bold text-white">
                  {grade ? 'Edit grade' : 'Grade submission'}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {grading && (
        <GradeDialog studentName={grading.student.name} max={activity.points} initial={grading.grade}
          onCancel={() => setGrading(null)}
          onSave={(g) => { onGrade(activity.id, grading.student.id, g); setGrading(null) }} />
      )}
    </div>
  )
}
