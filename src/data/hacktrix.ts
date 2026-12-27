export const EVENT_META = {
  title: 'HACKTRIX 2K27',
  subtitle: 'The 24-hour national hackathon',
  collaboration: 'In collaboration with Salesforce',
  secondaryPartner: 'Onyx Edutech',
  editionNote: 'This is the first edition.',
  presentedBy: 'CLUSTRIX PRESENTS · DATES & VENUE',
  datesShort: '12–13 Feb 2027',
  datesLong: '12–13 February 2027',
  deadlineShort: '02 Feb 2027',
  deadlineLong: '02 February 2027',
  venueShort: "St. Peter's Engineering College",
  venueFull: "St. Peter's Engineering College (UGC – Autonomous), Maisammaguda, Hyderabad, Telangana",
  prizePool: '₹60,000',
  teamSize: '3–4 Members',
  duration: '24 Hours',
  countdownTargetISO: '2027-02-12T08:00:00+05:30',
  registerUrl: 'https://hacktrix.tech/#register',
  shortlistedRegisterUrl: 'https://hacktrix.tech/register',
  phase2FeeNote: '₹399 per head',
  phase2HowItWorksFee: '₹499 per head',
} as const

export const HERO_STATS = [
  { label: 'Collaboration', value: 'Onyx Edutech' },
  { label: 'Prize Pool', value: '₹60,000' },
  { label: 'Team Size', value: '3–4 Members' },
  { label: 'Phase 1 Deadline', value: '02 Feb 2027' },
]

export const ABOUT_FACTS = [
  { label: 'Team size', value: '3 to 4 members' },
  { label: 'Prize pool', value: '₹60,000 total awards' },
  { label: 'Eligibility', value: 'Any year, any branch' },
  { label: 'Teams', value: 'Inter-college and intra-college' },
  { label: 'Format', value: '24 hours, national level' },
  { label: 'Registration closes', value: '02 February 2027' },
  { label: 'Dates', value: '12–13 February 2027' },
  { label: 'Venue', value: "St. Peter's Engineering College" },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: 'Phase 1 · Free',
    description:
      'Form a team of 3–4, pick a track and submit your abstract on Unstop by 02 Feb 2027. No fee.',
    accent: '#fc7a04',
  },
  {
    step: '2',
    title: 'Shortlisting',
    description:
      'Top Unstop abstract submissions are shortlisted and invited for the 24-hour on-campus finale.',
    accent: '#ff9d42',
  },
  {
    step: '3',
    title: 'Phase 2 · ₹499 per head',
    description: 'Covers food and refreshments for both days.',
    accent: '#b8212f',
  },
]

export interface OpenSparkPrompt {
  track: string
  prompt: string
}

export const OPEN_SPARK_PROMPTS: OpenSparkPrompt[] = [
  {
    track: 'AI Agents',
    prompt: 'Multi-agent codebase PR reviewer that catches logic regressions with zero LLM bloat.',
  },
  {
    track: 'AI Agents',
    prompt: 'Tool-using campus lab scheduler that resolves room conflicts and notifies teams automatically.',
  },
  {
    track: 'Healthcare',
    prompt: 'Low-bandwidth rural triage assistant that summarizes symptoms and flags emergency urgency.',
  },
  {
    track: 'Healthcare',
    prompt: 'Voice-friendly medication adherence companion with caregiver alerts for elderly patients.',
  },
  {
    track: 'Cybersecurity',
    prompt: 'Real-time phishing and spoofed-domain detector that explains every red flag before you click.',
  },
  {
    track: 'Cybersecurity',
    prompt: 'Automated repo auditor flagging leaked secrets, vulnerable dependencies, and risky permissions.',
  },
  {
    track: 'Open Innovation',
    prompt: 'Smart campus energy dashboard correlating classroom occupancy with AC and lighting waste.',
  },
  {
    track: 'Open Innovation',
    prompt: 'Peer-learning EdTech workspace turning recorded lectures into timestamped flashcards and quizzes.',
  },
]

export interface TrackItem {
  id: 'ai-agents' | 'healthcare' | 'cybersecurity' | 'open-innovation'
  number: string
  label: string
  title: string
  summary: string
  description: string
  focusAreas: string[]
  techStack: string[]
  accentHex: string
}

export const TRACKS: TrackItem[] = [
  {
    id: 'ai-agents',
    number: '01',
    label: 'Track 1',
    title: 'AI Agents',
    summary: 'Autonomous multi-step workflows, tool-using assistants, and reliable human-in-the-loop orchestration.',
    description:
      'Build reliable agentic applications capable of decomposing goals, invoking tools/APIs, verifying outputs, and collaborating across multi-step tasks.',
    focusAreas: [
      'Autonomous campus study, scheduling, or evaluation agents',
      'Multi-agent research assistants with citation verification',
      'Developer ops agents for debugging, PR triage, and test generation',
      'Workflow orchestration with human-in-the-loop review gates',
      'Evaluation harnesses measuring agent safety, latency, and accuracy',
    ],
    techStack: ['Python', 'TypeScript', 'Node.js', 'LangGraph / CrewAI', 'Tool Calling APIs', 'Vector DBs', 'Docker'],
    accentHex: '#fc7a04',
  },
  {
    id: 'healthcare',
    number: '02',
    label: 'Track 2',
    title: 'Healthcare',
    summary: 'Smart triage, rural telehealth, diagnostics assistance, medication adherence, and emergency response.',
    description:
      'Design practical prototypes reducing triage delays, improving chronic care adherence, or delivering reliable health guidance for underserved communities.',
    focusAreas: [
      'Smart triage, symptom intake, and prioritization workflows',
      'Rural telehealth platforms built for low-bandwidth environments',
      'Medication adherence tracking and caregiver alert systems',
      'Medical report summarization with explainable indicators',
      'Emergency response and hospital resource coordination tools',
    ],
    techStack: ['Python', 'FastAPI', 'PyTorch', 'TensorFlow', 'React / Next.js', 'PostgreSQL', 'FHIR APIs', 'Flutter'],
    accentHex: '#b8212f',
  },
  {
    id: 'cybersecurity',
    number: '03',
    label: 'Track 3',
    title: 'Cybersecurity',
    summary: 'Phishing defense, anomaly detection, repository auditing, and resilient incident response tools.',
    description:
      'Engineer defensive solutions detecting threats early, hardening software infrastructure, and protecting sensitive user data.',
    focusAreas: [
      'Real-time phishing, spoofed domain, and social-engineering detection',
      'Automated dependency and static vulnerability scanning for repos',
      'Anomaly detection across API traffic, logs, or authentication flows',
      'Privacy-preserving credential verification and zero-trust helpers',
      'Incident response playbooks and security posture dashboards',
    ],
    techStack: ['Go', 'Python', 'Rust', 'Wireshark / Zeek', 'OWASP Tools', 'OpenSSL', 'SIEM Pipelines', 'WebAuthn'],
    accentHex: '#ff9d42',
  },
  {
    id: 'open-innovation',
    number: '04',
    label: 'Track 4',
    title: 'Open Innovation',
    summary: 'Build anything bold outside the first three tracks.',
    description:
      'Cross-domain prototypes spanning education, climate, fintech, smart campuses, accessibility, and developer productivity.',
    focusAreas: [
      'Smart campus energy monitoring, transit tracking, or lab utilization',
      'Interactive EdTech platforms built for collaborative peer learning',
      'Personal finance, micro-budgeting, and transparent expense tools',
      'Accessibility utilities supporting diverse physical and learning needs',
      'Developer productivity tools and open-source workflow improvements',
    ],
    techStack: ['React', 'Vue', 'Node.js', 'Go', 'Python', 'Flutter', 'IoT / MQTT', 'Cloud APIs'],
    accentHex: '#cfd4dc',
  },
]

export const PERKS = [
  {
    index: '01',
    title: 'Cash prizes',
    detail: 'Share of the ₹60,000 total prize pool across main round champions, track honours, and standout builds.',
  },
  {
    index: '02',
    title: 'Certificates',
    detail: 'Official participation and merit certificates backed by Clustrix, SPEC, and event collaborators.',
  },
  {
    index: '03',
    title: 'Mentoring',
    detail: 'Hands-on technical mentoring and evaluation checkpoint feedback across all 6 sprints.',
  },
  {
    index: '04',
    title: 'Internship opportunities',
    detail: 'Direct internship pathways for standout builders and finalist teams.',
  },
]

export interface ScheduleSlot {
  time: string
  title: string
  note?: string
  kind: 'milestone' | 'sprint' | 'eval' | 'break'
  phase: 'morning' | 'day' | 'evening' | 'night' | 'dawn' | 'finale'
}

export const DAY_1_SCHEDULE: ScheduleSlot[] = [
  { time: '8:00 AM', title: 'Registration opens', kind: 'milestone', phase: 'morning' },
  { time: '9:00 AM', title: 'Opening session', note: 'Until 10:30 AM.', kind: 'milestone', phase: 'morning' },
  { time: '10:30 AM', title: 'Hacking begins', note: 'Sprint 1 until 1:00 PM.', kind: 'sprint', phase: 'day' },
  { time: '1:00 PM', title: 'Lunch break', kind: 'break', phase: 'day' },
  { time: '2:00 PM', title: 'Sprint 2', note: 'Until 4:30 PM.', kind: 'sprint', phase: 'day' },
  { time: '4:30 PM', title: 'Round 1 evaluation', kind: 'eval', phase: 'evening' },
  { time: '5:30 PM', title: 'Fun break', kind: 'break', phase: 'evening' },
  { time: '6:00 PM', title: 'Sprint 3', note: 'Until 8:30 PM.', kind: 'sprint', phase: 'evening' },
  { time: '8:30 PM', title: 'Dinner break', kind: 'break', phase: 'night' },
  { time: '9:30 PM', title: 'Sprint 4', note: 'Until 12:30 AM, with a short break at 11:00 PM.', kind: 'sprint', phase: 'night' },
  { time: '12:30 AM', title: 'Midnight fun break', kind: 'break', phase: 'night' },
  { time: '1:00 AM', title: 'Sprint 5', note: 'Until 4:00 AM.', kind: 'sprint', phase: 'night' },
  { time: '4:00 AM', title: 'Tea and snack break', kind: 'break', phase: 'dawn' },
  { time: '4:30 AM', title: 'Sprint 6', note: 'Until 7:30 AM.', kind: 'sprint', phase: 'dawn' },
]

export const DAY_2_SCHEDULE: ScheduleSlot[] = [
  { time: '7:30 AM', title: 'Breakfast', kind: 'break', phase: 'morning' },
  { time: '8:30 AM', title: 'Round 2 evaluation', kind: 'eval', phase: 'morning' },
  { time: '10:30 AM', title: 'Hacking ends, main round begins', kind: 'milestone', phase: 'finale' },
  { time: '12:00 PM', title: 'Results and prizes', note: 'Winners are announced. The event closes by 1:00 PM.', kind: 'milestone', phase: 'finale' },
]

export const SPONSORS = [
  {
    slot: '01 · Lead Sponsor',
    role: 'In Collaboration With · Lead Sponsor',
    name: 'Salesforce',
    description: 'Title industry collaborator powering Hacktrix 2K27 builders.',
    status: 'confirmed' as const,
  },
  {
    slot: '02 · Associate Partner',
    role: 'Associate Partner',
    name: 'Sponsor Slot 01',
    description: 'Revealing soon',
    status: 'tba' as const,
  },
  {
    slot: '03 · Associate Partner',
    role: 'Associate Partner',
    name: 'Sponsor Slot 02',
    description: 'Revealing soon',
    status: 'tba' as const,
  },
  {
    slot: '04 · Associate Partner',
    role: 'Associate Partner',
    name: 'Sponsor Slot 03',
    description: 'Revealing soon',
    status: 'tba' as const,
  },
]

export const FAQ_ITEMS = [
  {
    id: '01',
    q: 'Who can participate?',
    a: 'Students from any year and any branch are welcome. Both inter-college and intra-college teams can participate.',
  },
  {
    id: '02',
    q: 'What is the team size?',
    a: 'Every team must consist of 3 to 4 members.',
  },
  {
    id: '03',
    q: 'Is there a registration fee?',
    a: 'Phase 1 abstract submission on Unstop is completely free. Shortlisted teams invited to the 24-hour on-campus finale pay the Phase 2 fee covering food and refreshments for both days (see Register section below).',
  },
  {
    id: '04',
    q: 'How do registration and selection work?',
    a: 'Form a team of 3–4, pick one of the four tracks, and submit your abstract on Unstop by 02 Feb 2027. Top submissions are shortlisted and invited to complete Phase 2 registration for the on-campus finale.',
  },
  {
    id: '05',
    q: 'Are problem statements given?',
    a: 'No problem statements are given. You choose the problem inside your track — or spin the Open Spark prompt generator for inspiration.',
  },
  {
    id: '06',
    q: 'How are teams evaluated?',
    a: 'Teams go through Round 1 evaluation (Day 1, 4:30 PM), Round 2 evaluation (Day 2, 8:30 AM), and the main round finale beginning at 10:30 AM on Day 2.',
  },
  {
    id: '07',
    q: 'What do participants get?',
    a: 'A share of the ₹60,000 prize pool, certificates, hands-on mentoring, and direct internship pathways for standout builders and finalist teams.',
  },
  {
    id: '08',
    q: 'Will food be provided?',
    a: 'Yes! Phase 2 covers food and refreshments for both days — lunch, fun break snacks, dinner, midnight break, tea/snacks, and Day 2 breakfast.',
  },
  {
    id: '09',
    q: 'When and where is it?',
    a: "12–13 February 2027 (24 hours, national level) at St. Peter's Engineering College (UGC – Autonomous), Maisammaguda, Hyderabad, Telangana.",
  },
  {
    id: '10',
    q: 'Who do I contact with questions?',
    a: 'Reach out to Student Coordinators M. Ram (+91 9963686126) or P. Rishitha Reddy (+91 9391249472), or Faculty Coordinators Mrs. S.K. Shubani and Mr. L. Surender.',
  },
]

export const CONTACTS = {
  faculty: [
    { name: 'Mrs. S.K. Shubani', role: 'Faculty Coordinator' },
    { name: 'Mr. L. Surender', role: 'Faculty Coordinator' },
  ],
  students: [
    { name: 'M. Ram', phone: '+91 9963686126', tel: 'tel:+919963686126' },
    { name: 'P. Rishitha Reddy', phone: '+91 9391249472', tel: 'tel:+919391249472' },
  ],
  leadership: [
    { role: 'Secretary', name: 'Mr. T. V. Reddy' },
    { role: 'Principal', name: 'Dr. K. Venkata Rao' },
    { role: 'Directors', name: 'Mr. T. Anuraag Reddy & Mrs. T. Saroja Reddy' },
    { role: 'HOD', name: 'Dr. P. Sruthi' },
  ],
}
