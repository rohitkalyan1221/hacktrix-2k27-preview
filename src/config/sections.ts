export type SectionId =
  | 'hero'
  | 'about'
  | 'how-it-works'
  | 'tracks'
  | 'prizes'
  | 'schedule'
  | 'sponsors'
  | 'faq'
  | 'register'

export interface SectionDefinition {
  id: SectionId
  indexLabel: string
  label: string
  mascotGuideLine: string
  showInNav: boolean
  accentHex: string
}

export const SECTIONS: SectionDefinition[] = [
  {
    id: 'hero',
    indexLabel: '00',
    label: 'Hero',
    mascotGuideLine: 'Welcome to HACKTRIX 2K27! Scroll down to explore every station.',
    showInNav: false,
    accentHex: '#fc7a04',
  },
  {
    id: 'about',
    indexLabel: '01',
    label: 'About',
    mascotGuideLine: 'First edition hosted by Clustrix at SPEC — 24 non-stop hours!',
    showInNav: true,
    accentHex: '#ff9d42',
  },
  {
    id: 'how-it-works',
    indexLabel: '02',
    label: 'How It Works',
    mascotGuideLine: 'Free Phase 1 on Unstop! Try spinning Open Spark for bold ideas.',
    showInNav: false,
    accentHex: '#fc7a04',
  },
  {
    id: 'tracks',
    indexLabel: '03',
    label: 'Tracks',
    mascotGuideLine: 'Pick a track to inspect its 3D emblem and suggested tech stack.',
    showInNav: true,
    accentHex: '#b8212f',
  },
  {
    id: 'prizes',
    indexLabel: '04',
    label: 'Prizes',
    mascotGuideLine: '₹60,000 pool, certificates, mentoring & internship pathways!',
    showInNav: true,
    accentHex: '#fc7a04',
  },
  {
    id: 'schedule',
    indexLabel: '05',
    label: 'Schedule',
    mascotGuideLine: 'Day 1 morning kickoff through overnight sprints to Day 2 finale.',
    showInNav: true,
    accentHex: '#ff9d42',
  },
  {
    id: 'sponsors',
    indexLabel: '06',
    label: 'Sponsors',
    mascotGuideLine: 'Backed by Salesforce alongside Onyx Edutech collaboration.',
    showInNav: true,
    accentHex: '#9aa0a6',
  },
  {
    id: 'faq',
    indexLabel: '07',
    label: 'FAQ',
    mascotGuideLine: 'Got questions? Tap any card below for quick answers.',
    showInNav: true,
    accentHex: '#b8212f',
  },
  {
    id: 'register',
    indexLabel: '08',
    label: 'Register',
    mascotGuideLine: 'Final stop! Register your 3–4 member team before 02 Feb 2027.',
    showInNav: false,
    accentHex: '#fc7a04',
  },
]
