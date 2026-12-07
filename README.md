# All-In-One Classroom System

A high-fidelity, interactive mobile prototype for a classroom application where students can view their subjects, check and submit activities, and message their class group chats.

Made for **ITEC 80 (Human Computer Interaction)** at Cavite State University, Tanza Campus.

**Author:** Mark Allen C. Salomon, BSIT
**Live demo:** _add your Vercel / GitHub Pages link here_

> This is a front-end prototype. All data (subjects, professors, activities, chats) is sample data stored in `src/data/index.js`, and login and submissions are simulated. Changes you make in the prototype (added subjects, submissions, profile edits and settings) are saved to `localStorage` so they survive a page reload.

---

## Demo Accounts

Demo accounts are shown in a reference panel beside the login screen (outside the app frame). Click an account there to fill the form, or type the credentials manually.

| Role | Name | ID | Email | Password | Classes |
|---|---|---|---|---|---|
| Student | Juan Dela Cruz | `202612345` | `juan.delacruz@cvsu.edu.ph` | `student123` | All subjects |
| Professor | Prof. Maria Santos | `P-1001` | `professor@cvsu.edu.ph` | `professor123` | ITEC 85 — Information Assurance and Security 1 |
| Professor | Prof. Juan Reyes | `P-1002` | `juan.reyes@cvsu.edu.ph` | `professor123` | ITEC 80 — Human Computer Interaction |
| Professor | Prof. Ana Cruz | `P-1003` | `ana.cruz@cvsu.edu.ph` | `professor123` | ITEC 90 — Network Fundamentals |

Each professor only sees and manages their assigned class (activities, announcements, group chat and grading). The student sees every subject with its assigned professor. Subjects added through the student's **Add subject** form are assigned to the first professor (`P-1001`) by default.

---

## Screenshots

| Login | Home | My Subjects |
|---|---|---|
| ![Login](Screenshots/Login.png) | ![Home](Screenshots/Home.png) | ![Subjects](Screenshots/Subjects.png) |

| Activities | Submit Work | Submission |
|---|---|---|
| ![Activities](Screenshots/Activities.png) | ![Submit](Screenshots/Submit.png) | ![Done](Screenshots/Done.png) |

---

## Features

- **Login** screen with Student and Professor demo accounts
- **Home** with a welcome card, a swipeable row of subject cards with page dots, and Quick Access shortcuts
- **Professor dashboard** with class stats, Quick Access shortcuts, recent submissions, and per-class management
- **My Subjects** list with each subject's status, plus an **Add subject** form
- **Subject** page with Overview, Announcements and Activities tabs, the professor's card, announcements, and a Video Call button
- **Professor class page** with Overview, Announcements and Activities tabs, plus create activity and post announcement forms
- **Grading** where professors review submissions and record a score and feedback, which the student sees on their activity
- **Activities** list per subject with filter chips (All, Quizzes, Assignments, Projects) and a submission status on each item
- **Activity details** with description, steps and due date
- **Submit Work** with a file picker, an optional note to the professor, and a confirmation dialog before submitting
- **Submission successful** screen with the file name, time and a reference number, plus the option to view or remove a submission
- **Chats** list with one group chat per subject (scoped to their own class for professors), with sent and received message bubbles and a working message box
- **Profile** with editable name and email
- **Settings** with notification, reminder and sound toggles and a **dark theme**
- **Persistence:** role, account, subjects, activities, grades, settings, the current screen, submissions and profile edits are kept in `localStorage`
- **Per-subject professors:** each professor only sees and manages the class assigned to them, while the student sees all subjects
- **Accessibility:** 44 px tap targets, visible keyboard focus rings, labeled icon buttons, and dialogs that close with Escape
- **Responsive layout:** full screen on phones, shown inside a phone frame on larger screens

---

## HCI Requirements Checklist

| Requirement | How the prototype meets it |
|---|---|
| **Consistency** | One green theme, the same header and bottom navigation on every screen, and the same card style for subjects, activities and chats. |
| **Visibility** | Due dates, status pills ("Not submitted"), file details and Quick Access shortcuts are shown on screen. |
| **Feedback** | Toast messages for actions, and a "Submission successful" screen with a check icon, message, file name, time and reference number. |
| **User Control** | Back arrows, Cancel in the submit dialog, an X to remove a chosen file, and a way to remove a submission. |
| **Error Prevention** | A "Submit this work?" confirmation dialog, and a required-file marker on the Submit Work screen. |
| **Clear Navigation** | Screen titles in the header, a highlighted bottom navigation tab, and back arrows that return to the correct parent screen. |
| **Visual Hierarchy** | Large green headings first, details second, and a dark green primary button above lighter secondary buttons. |

---

## HCI / UX Design Considerations

- **Interaction styles:** tap buttons and cards to open pages, type in the login and chat fields, and swipe the subject cards on Home.
- **Navigation and user flow:** Login → Home → My Subjects → Subject → Activities → Activity → Submit Work → Confirmation. Chats and Profile are reachable from the bottom navigation.
- **Feedback:** selected buttons and icons are highlighted in green, "Ongoing" labels show subject status, and confirmation messages appear after successful actions.
- **Sensory channels:** text explains information, icons help users recognize features quickly, and green highlights mark important buttons.
- **Accessibility:** clear labels, icons paired with text, readable text, tap-friendly buttons, and a dark theme option.
- **Consistency:** the same theme, navigation, button styles and layout structure across all screens.

---

## Usability Testing

I tested the prototype by going through the whole user flow and found these issues.

| # | Issue | Heuristic | Status |
|---|---|---|---|
| 1 | The Activities screen showed a menu button instead of a back arrow, so users could not return to their subject. | User control and freedom | Fixed: back arrow added that returns to the selected subject. |
| 2 | Chats in the bottom navigation opened one subject's conversation only. | Flexibility and efficiency of use | Fixed: a Chats list with one conversation per subject. |
| 3 | The Settings and Edit Profile buttons showed a message but opened nothing. | Visibility of system status | Fixed: built a working Settings screen and editable profile. |
| 4 | Small tap targets on the filter chips and bottom navigation labels. | Fitts's law, accessibility | Fixed: header buttons, chips and nav items are now at least 44 px tall. |
| 5 | Every subject shows the same list of activities, and the subject name was hard-coded. | Match between system and the real world | Fixed: activities and announcements are now scoped to each subject and screens show the selected subject. |
| 6 | The Announcements tab was always empty. | Visibility of system status | Fixed: announcements render in the Overview and Announcements tabs. |
| 7 | Reloading the page on the Submission screen crashed, and added subjects crashed when opened. | Error prevention | Fixed: state is persisted and guarded, and new subjects get a default professor and chat. |
| 8 | Dark theme had low-contrast and invisible text in the bottom navigation and some fields. | Consistency and standards, accessibility | Fixed: added matching dark-mode colors for all surfaces and text. |
| 9 | Chat messages from the user looked the same as incoming messages. | Recognition rather than recall | Fixed: sent messages are right-aligned green bubbles, received ones stay on the left. |
| 10 | Profile edits and settings were lost after leaving the screen. | Visibility of system status | Fixed: profile, settings, submissions and the current screen are saved to `localStorage`. |

---

## Tech Stack

- [React](https://react.dev/) 19 with hooks
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- Inline SVG icons (no icon library)

---

## Getting Started

**Requirements:** Node.js 18 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open `http://localhost:5173`.

**Test on your phone:** run `npm run dev -- --host` and open the Network address it prints (for example `http://192.168.x.x:5173`) on a phone connected to the same Wi-Fi.

**Build for production:**

```bash
npm run build
npm run preview
```

### Deploying to GitHub Pages

`vite.config.js` sets the base path to `/High-Fidelity-Wireframe/` when the `GITHUB_PAGES` environment variable is set. Set it when building for GitHub Pages, and make sure the base path matches your repository name.

Vercel needs no extra setup: import the repository and deploy.

---

## Project Structure

```
Highfidelity/
├── public/
├── src/
│   ├── components/     # Screens and reusable UI (Home, Subject, Activities, Settings, ...)
│   ├── data/
│   │   └── index.js    # Sample subjects, professors, activities, chats, navigation config
│   ├── App.jsx         # Screen switching, shared state, layout frame
│   ├── theme.js        # Color tokens (CSS variables, light and dark)
│   ├── index.css       # Tailwind import and theme variables
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

### How it works

- `App.jsx` keeps the role, account, current screen, selected subject, selected activity, submissions, grades and settings in React state, and `go('screen')` switches between screens.
- Professors are scoped with `mySubjects` and `myActivities` (filtered by `account.id`); the student path uses all subjects and activities.
- State is persisted to `localStorage` (role, account, subjects, activities, grades, screen, subject, activity, submissions, settings and profile) so the prototype resumes where you left off after a reload.
- Back arrows are defined in one place, the `BACK_TO` map in `App.jsx`.
- Colors come from CSS variables in `index.css`, and the dark theme swaps them with a `dark` class.
- Activities and announcements are tagged by subject code, so each subject shows its own content, and each subject carries a `professorId`.
- To change subjects, professors, activities or chat messages, edit `src/data/index.js`.

---

## Acknowledgments

Built for the HCI laboratory activity of ITEC 80, Cavite State University, Tanza Campus. The design follows the earlier mid-fidelity wireframe and HCI/UX design considerations submitted for the same project.
