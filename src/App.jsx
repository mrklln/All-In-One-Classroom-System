import { useState, useEffect, useRef } from 'react'
import Header from './components/Header'
import BottomNav from './components/BottomNav'
import Drawer from './components/Drawer'
import Toast from './components/Toast'
import Login from './components/Login'
import DemoAccountsPanel from './components/DemoAccountsPanel'
import Home from './components/Home'
import Subjects from './components/Subjects'
import Subject from './components/Subject'
import TaskList from './components/TaskList'
import Activities from './components/Activities'
import GroupChat from './components/GroupChat'
import ChatList from './components/ChatList'
import Profile from './components/Profile'
import ActivityDetail from './components/ActivityDetail'
import SubmitWork from './components/SubmitWork'
import Confirmation from './components/Confirmation'
import Settings from './components/Settings'
import ProfessorHome from './components/ProfessorHome'
import ProfessorClasses from './components/ProfessorClasses'
import ProfessorClass from './components/ProfessorClass'
import ProfessorActivity from './components/ProfessorActivity'
import CreateActivity from './components/CreateActivity'
import PostAnnouncement from './components/PostAnnouncement'
import ProfessorProfile from './components/ProfessorProfile'
import { ACCOUNTS, TITLES_BY_ROLE, loadSubjects, loadActivities, normalizeSubject } from './data'

const FALLBACK_SETTINGS = { notifications: true, reminders: true, sound: true, dark: false }

const STUDENT_SCREENS = new Set(['home', 'subjects', 'subject', 'tasks', 'activities', 'detail', 'submit', 'done', 'chats', 'chat', 'profile', 'settings'])
const PROFESSOR_SCREENS = new Set(['home', 'subjects', 'prof-class', 'prof-activity', 'prof-create', 'prof-announce', 'chats', 'chat', 'profile', 'settings'])

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function publicAccount(account) {
  return { role: account.role, id: account.id, email: account.email, name: account.name, first: account.first }
}

export default function App() {
  const [role, setRole] = useState(() => localStorage.getItem('role') || 'student')
  const [account, setAccount] = useState(() => {
    const saved = readStorage('account', null)
    if (saved?.role) return saved
    return publicAccount(ACCOUNTS.find((a) => a.role === (localStorage.getItem('role') || 'student')) || ACCOUNTS[0])
  })
  const [screen, setScreen] = useState(() => {
    const saved = localStorage.getItem('screen') || 'login'
    if (saved === 'done') {
      const submissions = readStorage('submissions', {})
      const id = Number(localStorage.getItem('activityId'))
      if (!submissions[id]) return 'detail'
    }
    return saved
  })
  const [loginPrefill, setLoginPrefill] = useState(null)
  const [subjects, setSubjects] = useState(loadSubjects)
  const [subjectCode, setSubjectCode] = useState(() => localStorage.getItem('subjectCode'))
  const [tab, setTab] = useState('Overview')
  const [activities, setActivities] = useState(loadActivities)
  const [activityId, setActivityId] = useState(() => Number(localStorage.getItem('activityId')))
  const mySubjects = role === 'professor' ? subjects.filter((s) => s.professorId === account?.id) : subjects
  const myCodes = new Set(mySubjects.map((s) => s.code))
  const myActivities = role === 'professor' ? activities.filter((a) => myCodes.has(a.subject)) : activities
  const subject = mySubjects.find((s) => s.code === subjectCode) || mySubjects[0] || subjects[0]
  const activity = myActivities.find((a) => a.id === activityId) || myActivities[0] || activities[0]
  const [from, setFrom] = useState('tasks')
  const [submissions, setSubmissions] = useState(() => readStorage('submissions', {}))
  const [grades, setGrades] = useState(() => readStorage('grades', {}))
  const [drawer, setDrawer] = useState(false)
  const [message, setMessage] = useState('')
  const [settings, setSettings] = useState(() => ({ ...FALLBACK_SETTINGS, ...readStorage('settings', {}) }))
  const toastTimer = useRef()

  const allowedScreens = role === 'professor' ? PROFESSOR_SCREENS : STUDENT_SCREENS
  const activeScreen = screen === 'login' || allowedScreens.has(screen) ? screen : 'home'

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  useEffect(() => {
    localStorage.setItem('screen', activeScreen)
    if (subject) localStorage.setItem('subjectCode', subject.code)
    if (activity) localStorage.setItem('activityId', String(activity.id))
  }, [activeScreen, subject, activity])

  useEffect(() => {
    localStorage.setItem('role', role)
  }, [role])

  useEffect(() => {
    if (account) localStorage.setItem('account', JSON.stringify(account))
  }, [account])

  useEffect(() => {
    localStorage.setItem('submissions', JSON.stringify(submissions))
  }, [submissions])

  useEffect(() => {
    localStorage.setItem('grades', JSON.stringify(grades))
  }, [grades])

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings))
  }, [settings])

  useEffect(() => {
    localStorage.setItem('subjects', JSON.stringify(subjects))
  }, [subjects])

  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(activities))
  }, [activities])

  const toast = (m) => {
    clearTimeout(toastTimer.current)
    setMessage(m)
    toastTimer.current = setTimeout(() => setMessage(''), 1800)
  }
  const go = (s) => { setDrawer(false); setScreen(s) }
  const openSubject = (s) => { setSubjectCode(s.code); setTab('Overview'); setScreen('subject') }
  const ownsSubject = (code) => {
    if (role !== 'professor') return true
    return subjects.some((s) => s.code === code && s.professorId === account?.id)
  }
  const openClass = (s) => {
    if (!ownsSubject(s.code)) return toast('That class is not assigned to you.')
    setSubjectCode(s.code); setTab('Overview'); setScreen('prof-class')
  }
  const openChat = (s) => {
    if (!ownsSubject(s.code)) return toast('That class is not assigned to you.')
    setSubjectCode(s.code); setScreen('chat')
  }
  const openActivity = (a, origin) => { setActivityId(a.id); setFrom(origin); setScreen('detail') }
  const openProfessorActivity = (a) => {
    if (!ownsSubject(a.subject)) return toast('That class is not assigned to you.')
    setActivityId(a.id); setScreen('prof-activity')
  }
  const addSubject = ({ code, name }) => {
    const professor = ACCOUNTS.find((a) => a.role === 'professor')
    setSubjects((prev) => {
      const newCode = code.trim().toUpperCase()
      const newName = name.trim()
      if (!newCode || !newName) return prev
      if (prev.some((s) => s.code.toLowerCase() === newCode.toLowerCase())) return prev
      return [...prev, normalizeSubject({
        code: newCode,
        name: newName,
        icon: prev[0]?.icon || 'book',
        professorId: professor?.id,
        professor: professor ? { name: professor.name, role: 'Professor' } : undefined,
      })]
    })
  }
  const addActivity = (payload) => {
    const icons = { Quizzes: 'book', Assignments: 'clipboard', Projects: 'folder' }
    const colors = { Quizzes: '#9b59d0', Assignments: '#4caf50', Projects: '#3b6fd4' }
    const created = {
      id: Date.now(),
      subject: payload.subjectCode,
      title: payload.title.trim(),
      type: payload.type,
      due: payload.due.trim(),
      points: Number(payload.points) || 0,
      icon: icons[payload.type] || 'doc',
      color: colors[payload.type] || '#2f7d3e',
      description: payload.description.trim(),
      steps: payload.steps.split('\n').map((s) => s.trim()).filter(Boolean),
    }
    setActivities((prev) => [...prev, created])
    return created
  }
  const postAnnouncement = (code, announcement) => {
    setSubjects((prev) => prev.map((s) => (
      s.code === code
        ? { ...s, announcements: [{ id: Date.now(), ...announcement }, ...(s.announcements || [])] }
        : s
    )))
  }
  const sendMessage = (code, text, sender) => {
    const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    setSubjects((prev) => prev.map((s) => (
      s.code === code ? { ...s, chat: [...(s.chat || []), { from: sender, text, time }] } : s
    )))
  }
  const gradeSubmission = (id, studentId, grade) => {
    setGrades((prev) => ({
      ...prev,
      [`${id}:${studentId}`]: { ...grade, time: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) },
    }))
  }
  const submitWork = (data) => { setSubmissions({ ...submissions, [activity.id]: data }); setScreen('done') }
  const removeSubmission = () => {
    const rest = { ...submissions }
    delete rest[activity.id]
    setSubmissions(rest)
    toast('Submission removed')
  }
  const login = (acc) => {
    setRole(acc.role)
    setAccount(publicAccount(acc))
    setDrawer(false)
    setScreen('home')
  }
  const logout = () => { setDrawer(false); setScreen('login'); toast('You have been logged out') }

  const studentBack = { subject: 'subjects', chat: 'chats', tasks: 'subject', activities: 'subjects', detail: from, submit: 'detail', done: 'detail', settings: 'profile' }
  const professorBack = { 'prof-class': 'subjects', 'prof-activity': 'prof-class', 'prof-create': 'prof-class', 'prof-announce': 'prof-class', chat: 'chats', settings: 'profile' }
  const BACK_TO = role === 'professor' ? professorBack : studentBack
  const back = activeScreen in BACK_TO
  const onBack = () => go(BACK_TO[activeScreen])

  let title = TITLES_BY_ROLE[role]?.[activeScreen] || ''
  if (activeScreen === 'subject' || activeScreen === 'prof-class') title = subject?.code || title
  if (activeScreen === 'prof-activity') title = activity?.title || title

  const classActivities = (code) => myActivities.filter((a) => a.subject === code)
  const ownGrade = activity ? grades[`${activity.id}:${account?.id}`] : undefined

  const renderScreen = () => {
    if (role === 'professor') {
      switch (activeScreen) {
        case 'home':
          return <ProfessorHome account={account} subjects={mySubjects} activities={myActivities} submissions={submissions} grades={grades} go={go} openProfessorActivity={openProfessorActivity} />
        case 'subjects':
          return <ProfessorClasses subjects={mySubjects} activities={myActivities} submissions={submissions} grades={grades} openClass={openClass} />
        case 'prof-class':
          return <ProfessorClass subject={subject} activities={classActivities(subject?.code)} account={account} submissions={submissions} grades={grades} tab={tab} setTab={setTab} go={go} openProfessorActivity={openProfessorActivity} />
        case 'prof-activity':
          return <ProfessorActivity subject={subject} activity={activity} submissions={submissions} grades={grades} onGrade={gradeSubmission} />
        case 'prof-create':
          return <CreateActivity subject={subject} onCreate={addActivity} go={go} toast={toast} />
        case 'prof-announce':
          return <PostAnnouncement subject={subject} onPost={postAnnouncement} go={go} toast={toast} />
        case 'chats':
          return <ChatList openChat={openChat} subjects={mySubjects} />
        case 'chat':
          return <GroupChat key={subject?.code} subject={subject} role={role} userName={account?.name} onSend={sendMessage} />
        case 'profile':
          return <ProfessorProfile account={account} onSave={setAccount} go={go} logout={logout} toast={toast} />
        case 'settings':
          return <Settings settings={settings} setSettings={setSettings} toast={toast} />
        default:
          return null
      }
    }

    switch (activeScreen) {
      case 'home':
        return <Home go={go} openSubject={openSubject} subjects={subjects} />
      case 'subjects':
        return <Subjects openSubject={openSubject} subjects={subjects} onAdd={addSubject} />
      case 'subject':
        return <Subject subject={subject} tab={tab} setTab={setTab} go={go} toast={toast} />
      case 'tasks':
        return <TaskList subject={subject} activities={classActivities(subject?.code)} openActivity={openActivity} submissions={submissions} />
      case 'activities':
        return <Activities subject={subject} activities={classActivities(subject?.code)} openActivity={openActivity} submissions={submissions} />
      case 'detail':
        return <ActivityDetail subject={subject} activity={activity} submission={submissions[activity?.id]} grade={ownGrade} go={go} onRemove={removeSubmission} />
      case 'submit':
        return <SubmitWork activity={activity} go={go} onSubmit={submitWork} />
      case 'done':
        return <Confirmation activity={activity} submission={submissions[activity?.id]} go={go} />
      case 'chats':
        return <ChatList openChat={openChat} subjects={subjects} />
      case 'chat':
        return <GroupChat key={subject?.code} subject={subject} role={role} userName={account?.name} onSend={sendMessage} />
      case 'profile':
        return <Profile go={go} logout={logout} toast={toast} />
      case 'settings':
        return <Settings settings={settings} setSettings={setSettings} toast={toast} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-[100dvh] flex flex-col lg:flex-row items-center lg:items-start justify-center gap-4 bg-gray-300 sm:p-4">
      <div className={`relative flex flex-col w-full sm:max-w-97.5 h-[100dvh] sm:h-200 app-surface sm:rounded-4xl sm:border-4 border-black overflow-hidden ${settings.dark ? 'dark' : ''}`}>
        {activeScreen === 'login' ? (
          <Login key={loginPrefill?.email || 'login'} onSuccess={login} prefill={loginPrefill} />
        ) : (
          <>
            <Header title={title} back={back} onBack={onBack}
              onMenu={() => setDrawer(true)} onProfile={() => go('profile')} />
            <main className="flex-1 overflow-y-auto">
              {renderScreen()}
            </main>
            <BottomNav screen={activeScreen} go={go} role={role} />
          </>
        )}
        {drawer && <Drawer onClose={() => setDrawer(false)} go={go} logout={logout} role={role} />}
        <Toast message={message} />
      </div>
      {activeScreen === 'login' && <DemoAccountsPanel onPick={setLoginPrefill} />}
    </div>
  )
}
