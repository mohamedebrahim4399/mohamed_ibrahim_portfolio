export const cv = '/Mohamed_Ibrahim_ElSekely_Senior_Flutter_Engineer.pdf'
export const email = 'mohamedibrahim7553@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/mohamed-ibrahim-elsekely/'
export const github = 'https://github.com/mohamedebrahim4399'
export type Project = {
  id: string
  name: string
  type: string
  role: string
  intro: string
  story: [string, string][]
  stack: string[]
  play?: string
  apple?: string
  screens?: number
  downloads?: boolean
}
export const projects: Project[] = [
  {
    id: 'andalusia',
    name: 'Andalusia',
    type: 'Healthcare',
    role: 'Senior Flutter Developer · Andalusia Group',
    intro: 'I led four developers in bringing two patient apps into one.',
    story: [
      [
        'Two live apps, one replacement',
        'We kept Dot Care and Andalusia Health running while we built a single Flutter app in a new codebase. I set the technical direction, assigned work and reviewed pull requests. Once the replacement was stable, we launched it and retired the second app.',
      ],
      [
        'Making changes safer',
        'A small change could affect unrelated screens. I introduced Clean Architecture and BLoC to separate UI from business logic and keep changes within individual features.',
      ],
      [
        'Getting patients to the home screen faster',
        'I used Flutter DevTools to track memory leaks and unnecessary rebuilds. I disposed of unused controllers, closed streams and worked with the backend team on slow requests. In day-to-day use, I saw the home screen appear in about a second, down from occasional five-second waits.',
      ],
    ],
    stack: ['Flutter', 'BLoC', 'Clean Architecture', 'Flutter DevTools'],
    play: 'net.andalusiagroup.andalusiabooking',
    apple: 'eg/app/andalusia/id972029385',
    screens: 6,
    downloads: true,
  },
  {
    id: 'otluo',
    name: 'Otluo',
    type: 'Quran & audio',
    role: 'Sole Flutter Developer · Baianat',
    intro: 'I built a Quran reader with tap-to-explain verses and offline listening.',
    story: [
      [
        'Building the app from scratch',
        'I built the Android and iOS app as the sole Flutter developer. I used the existing Quran7M API and wrote a new mobile client.',
      ],
      [
        'Finding the right verse',
        'Each page was an SVG image. I mapped the start and end indices returned by the API to the verses on the page, so readers could tap a verse to open its commentary.',
      ],
      [
        'Reading without a connection',
        'I stored reading progress and pending changes in SQLite, then synced them when connectivity returned. Downloaded commentary and recitations work offline. Readers can also fetch commentary on demand.',
      ],
    ],
    stack: ['Flutter', 'SQLite', 'REST APIs', 'SVG', 'Offline sync'],
    play: 'com.quran7m.free.main',
    screens: 6,
    downloads: true,
  },
  {
    id: 'tatmeen',
    name: 'Tatmeen',
    type: 'Counseling',
    role: 'Flutter team lead · Baianat',
    intro: 'I led the team building patient and consultant apps from one codebase.',
    story: [
      [
        'Two different journeys',
        'Patients need to find a consultant and book a session. Consultants need to manage their schedules. I led the Flutter team and worked on the booking and consultation flows.',
      ],
      [
        'Keeping shared code together',
        'I configured Flutter flavors so the same codebase could produce Tatmeen and Tatmeen Provider, each with its own identity and workflows.',
      ],
    ],
    stack: ['Flutter', 'Flutter flavors', 'Firebase'],
    play: 'com.TatmeenApp.user',
    apple: 'eg/app/tatmeen/id6473836983',
    screens: 3,
  },
  {
    id: 'future',
    name: 'Future Academy',
    type: 'Education',
    role: 'Sole Flutter Developer · Freelance · Jan 2025 – Jan 2026',
    intro: 'I built an app for families to track attendance and recitation scores.',
    story: [
      [
        'From class to home',
        'As the sole mobile developer, I built and released the Android and iOS app. Students and parents can follow Quran memorization, recitation scores and attendance.',
      ],
      [
        'Day-to-day routines',
        'I implemented barcode attendance, activity points, monthly subscription reminders and progress notifications for families.',
      ],
    ],
    stack: ['Flutter', 'Barcode scanning', 'Push notifications'],
    play: 'com.futureacademyapp.app',
    apple: 'us/app/the-future-academy/id6798676031',
    screens: 3,
  },
  {
    id: 'ess',
    name: 'Dotcare ESS',
    type: 'Employee services',
    role: 'Senior Flutter Developer · Andalusia Group',
    intro: 'GPS attendance, leave requests and manager approvals for hospital staff.',
    story: [
      [
        'Keeping daily tasks reliable',
        'I maintain the Flutter app, fix defects and improve performance across attendance, leave requests and approval workflows.',
      ],
    ],
    stack: ['Flutter', 'GPS', 'Performance profiling'],
    play: 'com.andalusia.ess',
    apple: 'eg/app/dotcare-ess/id1624893971',
    screens: 3,
  },
  {
    id: 'ajmal',
    name: 'Ajmal',
    type: 'Well-being',
    role: 'Flutter team lead · Baianat',
    intro: 'Weekly planning, reflection and journaling for Muslim users.',
    story: [
      [
        'Leading while building',
        'I guided the Flutter team and built and maintained features alongside the other developers. The app brings planning, journaling and subscription content into one experience.',
      ],
    ],
    stack: ['Flutter', 'Dart', 'Android', 'iOS'],
    play: 'com.AjmalApp',
    apple: 'eg/app/ajmal/id6633426653',
    screens: 3,
  },
  {
    id: 'provider',
    name: 'Tatmeen Provider',
    type: 'Counseling',
    role: 'Flutter team lead · Baianat',
    intro: 'Scheduling and consultation management for counselors.',
    story: [
      [
        'The consultant side of Tatmeen',
        'I worked on provider scheduling, consultation management and notifications. A dedicated Flutter flavor let us ship a separate app while sharing code with the patient experience.',
      ],
    ],
    stack: ['Flutter', 'Flutter flavors', 'Push notifications'],
    play: 'com.TatmeenApp.consultant',
    apple: 'eg/app/tatmeen-provider/id6473837088',
    screens: 3,
  },
  {
    id: 'berries',
    name: 'Berries',
    type: 'Home services',
    role: 'Mobile Developer · Berries · Private project',
    intro: 'Home repairs with live contractor tracking and booking.',
    story: [
      [
        'From booking to arrival',
        'I built the mobile app from scratch, including bookings, contractor dashboards, payments and push notifications.',
      ],
      [
        'Live location',
        'I combined Socket.IO with Google Maps so customers could follow a contractor’s location in real time. I used Codemagic for mobile builds.',
      ],
    ],
    stack: ['Flutter', 'BLoC', 'Google Maps', 'Socket.IO', 'Codemagic'],
  },
  {
    id: 'tmeny',
    name: 'Tmeny',
    type: 'Pediatrics',
    role: 'Flutter team lead · Baianat',
    intro: 'A space for parents to ask pediatric health questions.',
    story: [
      [
        'Supporting parents',
        'I led Flutter development and worked with the team on feature delivery, maintenance and performance for the pediatric Q&A experience.',
      ],
    ],
    stack: ['Flutter', 'Dart', 'Android'],
    play: 'com.drwlady.app&gl=eg&hl=ar',
    screens: 3,
  },
  {
    id: 'tlawaty',
    name: 'Tlawaty',
    type: 'Education',
    role: 'Mobile Developer · Moltaqa',
    intro: 'A Quran app I stabilized and released on Android.',
    story: [
      [
        'Taking over an existing app',
        'I refactored unstable modules in the existing Flutter codebase and shipped the updated application on Google Play.',
      ],
    ],
    stack: ['Flutter', 'Refactoring', 'Android release'],
  },
  {
    id: 'nota',
    name: 'Nota',
    type: 'Productivity',
    role: 'Flutter Developer · Android',
    intro: 'A simple way to keep notes, tasks and memories together.',
    story: [
      [
        'Getting the Android app ready',
        'I contributed to core features, usability improvements and maintenance for the Android release.',
      ],
    ],
    stack: ['Flutter', 'Dart', 'Android'],
    play: 'com.nota.notes_app',
    screens: 3,
  },
]
export const jobs = [
  [
    'Andalusia Group',
    'Senior Flutter Developer',
    'Aug 2024 – Present',
    'I lead four Flutter developers, make architecture decisions and review code. We brought two patient apps together and maintain Dotcare ESS for hospital staff.',
  ],
  [
    'Moltaqa',
    'Mid-Level Mobile Developer',
    'Jan 2024 – Aug 2024',
    'I stabilized Tlawaty, integrated live data and maps across apps, and resolved store review issues for Android and iOS releases.',
  ],
  [
    'Baianat',
    'Flutter Developer',
    'Jan 2022 – Jan 2024',
    'I built Otluo solo and led Flutter work on Tatmeen, Tmeny and Ajmal. I also helped build reusable packages for chat interfaces and error handling.',
  ],
  [
    'Berries',
    'Mobile Developer · Part-time',
    'Jan 2021 – Jan 2022',
    'I built the home repair app, from booking and contractor dashboards to real-time tracking with Google Maps and Socket.IO.',
  ],
]
