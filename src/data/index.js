// Sample content + navigation config. Replace with real data later.

const DEFAULT_PROFESSOR = { name: 'Prof. TBA', role: 'Professor' }
const DEFAULT_CHAT = [{ from: 'prof', text: 'Welcome to the class group chat!', time: '8:00 AM' }]

export const SUBJECTS = [
  {
    code: 'ITEC 85',
    name: 'Information Assurance and Security 1',
    icon: 'laptop',
    professorId: 'P-1001',
    professor: { name: 'Prof. Maria Santos', role: 'Professor' },
    chat: [
      { from: 'prof', text: 'Good morning everyone! Activity 2 is due on Sep. 14.', time: '8:00 AM' },
      { from: 'Ana Reyes', text: "Good morning, Ma'am! Noted po.", time: '8:01 AM' },
    ],
    announcements: [
      { title: 'Quiz on Friday', due: 'Sep. 13' },
      { title: 'New Module Posted', due: 'Sep. 10' },
    ],
  },
  {
    code: 'ITEC 80',
    name: 'Human Computer Interaction',
    icon: 'monitor',
    professorId: 'P-1002',
    professor: { name: 'Prof. Juan Reyes', role: 'Professor' },
    chat: [
      { from: 'prof', text: 'Reminder: usability test reports are due this week.', time: '9:00 AM' },
      { from: 'Ana Reyes', text: 'Noted, submitting later po.', time: '9:05 AM' },
    ],
    announcements: [
      { title: 'Wireframe submission moved', due: 'Sep. 12' },
      { title: 'Usability test guidelines posted', due: 'Sep. 09' },
    ],
  },
  {
    code: 'ITEC 90',
    name: 'Network Fundamentals',
    icon: 'network',
    professorId: 'P-1003',
    professor: { name: 'Prof. Ana Cruz', role: 'Professor' },
    chat: [
      { from: 'prof', text: 'Lab moved to Room 204 starting tomorrow.', time: '7:30 AM' },
      { from: 'Ana Reyes', text: 'Thank you for the update, Ma\'am!', time: '7:32 AM' },
    ],
    announcements: [
      { title: 'Lab room change', due: 'Sep. 11' },
    ],
  },
]

export const USER = {
  first: 'Juan',
  name: 'Juan Dela Cruz',
  id: '202612345',
  email: 'juan.delacruz@cvsu.edu.ph',
}

export const ACCOUNTS = [
  {
    role: 'student',
    id: '202612345',
    email: 'juan.delacruz@cvsu.edu.ph',
    password: 'student123',
    name: 'Juan Dela Cruz',
    first: 'Juan',
  },
  {
    role: 'professor',
    id: 'P-1001',
    email: 'professor@cvsu.edu.ph',
    password: 'professor123',
    name: 'Prof. Maria Santos',
    first: 'Maria',
  },
  {
    role: 'professor',
    id: 'P-1002',
    email: 'juan.reyes@cvsu.edu.ph',
    password: 'professor123',
    name: 'Prof. Juan Reyes',
    first: 'Juan',
  },
  {
    role: 'professor',
    id: 'P-1003',
    email: 'ana.cruz@cvsu.edu.ph',
    password: 'professor123',
    name: 'Prof. Ana Cruz',
    first: 'Ana',
  },
]

export const STUDENTS = [
  { id: '202600001', name: 'Ana Reyes' },
  { id: '202600002', name: 'Mark Lim' },
  { id: '202600003', name: 'Bea Santos' },
]

// Sample work from classmates so the professor has submissions to review.
export const SAMPLE_SUBMISSIONS = {
  1: [
    { studentId: '202600001', fileName: 'activity1_quiz_reyes.pdf', size: '842 KB', time: 'Sep. 12, 9:10 AM', note: '', ref: 'SUB-10001' },
    { studentId: '202600002', fileName: 'activity1_quiz_lim.docx', size: '1.1 MB', time: 'Sep. 12, 10:02 AM', note: 'Submitted late.', ref: 'SUB-10002' },
  ],
  2: [
    { studentId: '202600003', fileName: 'breach_reflection_santos.pdf', size: '1.4 MB', time: 'Sep. 13, 8:45 PM', note: '', ref: 'SUB-10003' },
  ],
  11: [
    { studentId: '202600001', fileName: 'wireframe_analysis_reyes.pdf', size: '2.0 MB', time: 'Sep. 15, 6:12 PM', note: '', ref: 'SUB-10004' },
  ],
  21: [
    { studentId: '202600002', fileName: 'subnetting_lim.pdf', size: '615 KB', time: 'Sep. 14, 11:20 PM', note: '', ref: 'SUB-10005' },
  ],
}

export const ACTIVITIES = [
  {
    id: 1, subject: 'ITEC 85', title: 'Activity 1 - Quiz', type: 'Quizzes', due: 'Sep. 13', icon: 'book', color: '#9b59d0', points: 20,
    description: 'Short quiz covering Modules 1 to 3 on confidentiality, integrity and availability. Upload your completed answer sheet.',
    steps: ['Review Modules 1 to 3', 'Answer all 20 items', 'Upload your answer sheet as a PDF'],
  },
  {
    id: 2, subject: 'ITEC 85', title: 'Activity 2 - Assignment', type: 'Assignments', due: 'Sep. 14', icon: 'clipboard', color: '#4caf50', points: 50,
    description: 'Write a one-page reflection on a real data breach and explain which security principle failed.',
    steps: ['Choose one real-world data breach', 'Explain what happened and which principle failed', 'Save your work as PDF or DOCX and upload it'],
  },
  {
    id: 3, subject: 'ITEC 85', title: 'Activity 3 - Project', type: 'Projects', due: 'Sep. 20', icon: 'folder', color: '#3b6fd4', points: 100,
    description: 'Create a simple security awareness poster for students and submit it with a short write-up.',
    steps: ['Design a poster on password safety', 'Add a half-page write-up of your design choices', 'Zip both files and upload'],
  },
  {
    id: 11, subject: 'ITEC 80', title: 'Activity 1 - Wireframe Analysis', type: 'Assignments', due: 'Sep. 16', icon: 'monitor', color: '#2f7d3e', points: 30,
    description: 'Analyze a mobile app and identify the HCI principles it follows and breaks.',
    steps: ['Pick one mobile app', 'List three principles it follows and one it breaks', 'Submit a one-page analysis as PDF'],
  },
  {
    id: 12, subject: 'ITEC 80', title: 'Activity 2 - Usability Test', type: 'Projects', due: 'Sep. 22', icon: 'clipboard', color: '#3b6fd4', points: 100,
    description: 'Run a short usability test with three users and report your findings.',
    steps: ['Prepare three tasks', 'Test with three users', 'Submit your report deck as PDF'],
  },
  {
    id: 21, subject: 'ITEC 90', title: 'Activity 1 - Subnetting Exercise', type: 'Quizzes', due: 'Sep. 15', icon: 'network', color: '#9b59d0', points: 20,
    description: 'Solve ten subnetting problems and upload your answers.',
    steps: ['Review the subnetting module', 'Answer all ten items', 'Upload your answer sheet'],
  },
  {
    id: 22, subject: 'ITEC 90', title: 'Activity 2 - Network Diagram', type: 'Projects', due: 'Sep. 24', icon: 'folder', color: '#2f7d3e', points: 60,
    description: 'Draw a small office network diagram and label each device.',
    steps: ['Sketch the topology', 'Label routers, switches and hosts', 'Submit the diagram as PDF or ZIP'],
  },
]

export const TABS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'subjects', label: 'Subjects', icon: 'book' },
  { id: 'chats', label: 'Chats', icon: 'chat' },
  { id: 'profile', label: 'Profile', icon: 'user' },
]

export const PROFESSOR_TABS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'subjects', label: 'Classes', icon: 'book' },
  { id: 'chats', label: 'Chats', icon: 'chat' },
  { id: 'profile', label: 'Profile', icon: 'user' },
]

export const TABS_BY_ROLE = { student: TABS, professor: PROFESSOR_TABS }

export const TAB_OF = { home: 'home', subjects: 'subjects', subject: 'subjects', tasks: 'subjects', activities: 'subjects', detail: 'subjects', submit: 'subjects', done: 'subjects', chats: 'chats', chat: 'chats', profile: 'profile', settings: 'profile' }

export const PROFESSOR_TAB_OF = { home: 'home', subjects: 'subjects', 'prof-class': 'subjects', 'prof-activity': 'subjects', 'prof-create': 'subjects', 'prof-announce': 'subjects', chats: 'chats', chat: 'chats', profile: 'profile', settings: 'profile' }

export const TAB_OF_BY_ROLE = { student: TAB_OF, professor: PROFESSOR_TAB_OF }

export const TITLES = { home: 'Home', subjects: 'My Subjects', tasks: 'Activities', activities: 'Activities', detail: 'Activity Details', submit: 'Submit Work', done: 'Submission', chat: 'Group Chat', profile: 'Profile', settings: 'Settings' }

export const PROFESSOR_TITLES = { home: 'Professor Home', subjects: 'My Classes', 'prof-class': 'Class', 'prof-activity': 'Submissions', 'prof-create': 'New Activity', 'prof-announce': 'New Announcement', chat: 'Group Chat', profile: 'Profile', settings: 'Settings' }

export const TITLES_BY_ROLE = { student: TITLES, professor: PROFESSOR_TITLES }

function resolveProfessorId(s) {
  if (s.professorId) return s.professorId
  const match = ACCOUNTS.find((a) => a.role === 'professor' && a.name === s.professor?.name)
  return match?.id || ACCOUNTS.find((a) => a.role === 'professor')?.id || null
}

export function normalizeSubject(s) {
  return {
    ...s,
    professorId: resolveProfessorId(s),
    professor: s.professor || DEFAULT_PROFESSOR,
    chat: Array.isArray(s.chat) && s.chat.length ? s.chat : [...DEFAULT_CHAT],
    announcements: Array.isArray(s.announcements) ? s.announcements : [],
  }
}

export function loadSubjects() {
  try {
    const saved = localStorage.getItem('subjects')
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed) && parsed.length) return parsed.map(normalizeSubject)
    }
  } catch {
    // fall back to the sample subjects
  }
  return SUBJECTS.map(normalizeSubject)
}

export function loadActivities() {
  try {
    const saved = localStorage.getItem('activities')
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch {
    // fall back to the sample activities
  }
  return ACTIVITIES
}

export function loadProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem('profile'))
    return { ...USER, ...(saved || {}) }
  } catch {
    return USER
  }
}
