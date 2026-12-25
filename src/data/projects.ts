import type { Highlight, Skill } from './skills'

export type Project = {
  id: string
  name: string
  summary: string
  timeframe?: string
  highlights: Highlight[]
  tags: { name: string; skills: Skill[] }[]
  screenshot?: { src: string; alt: string }
  github?: string
  live?: string
  /** Marks an entry whose details have not been supplied yet. */
  placeholder?: boolean
}

// Sources of truth: public/resume/Angelina_Deol_Resume.pdf and each project's README.
export const projects: Project[] = [
  {
    id: 'aurivo',
    name: 'Aurivo',
    summary: 'Voice deepfake detection that shows its reasoning, not just a verdict.',
    timeframe: 'Jul 2026 – Sep 2026',
    highlights: [
      {
        text: 'Overlays the model’s graph-attention weights on a spectrogram to show which audio regions influenced each prediction.',
        skills: ['ai'],
      },
      {
        text: 'Runs inference in isolated subprocesses with timeout recovery, backed by 50 automated integration tests.',
        skills: ['software'],
      },
    ],
    tags: [
      { name: 'React', skills: ['software'] },
      { name: 'TypeScript', skills: ['software'] },
      { name: 'FastAPI', skills: ['software'] },
      { name: 'PostgreSQL', skills: ['software'] },
      { name: 'PyTorch', skills: ['ai'] },
      { name: 'Docker', skills: ['software'] },
    ],
    screenshot: {
      src: '/images/projects/aurivo.jpg',
      alt: 'Aurivo home page with options to upload a recording or record live audio',
    },
    github: 'https://github.com/angelina-deol/Aurivo',
    live: 'https://aurivo-ai.vercel.app/',
  },
  {
    id: 'interviewos',
    name: 'InterviewOS',
    summary: 'An AI interviewer that reads your repos and résumé, then asks about your own work.',
    timeframe: 'Aug 2025 – Sep 2025',
    highlights: [
      {
        text: 'Retrieves relevant code from a candidate’s repo to ground questions across technical, behavioral and project modes.',
        skills: ['ai'],
      },
      {
        text: 'Stores sessions and response history in SQLite so answers can be tracked and re-scored across attempts.',
        skills: ['software'],
      },
    ],
    tags: [
      { name: 'Next.js', skills: ['software'] },
      { name: 'TypeScript', skills: ['software'] },
      { name: 'Node.js', skills: ['software'] },
      { name: 'Express', skills: ['software'] },
      { name: 'SQLite', skills: ['software'] },
      { name: 'Groq API', skills: ['ai'] },
      { name: 'GitHub API', skills: ['software'] },
    ],
    screenshot: {
      src: '/images/projects/interviewos.jpg',
      alt: 'InterviewOS home page introducing an AI interviewer that reads your code',
    },
    github: 'https://github.com/angelina-deol/InterviewOS',
    live: 'https://tech-interview-os.vercel.app/',
  },
  {
    // TODO(Angelina): add summary, timeframe, highlights, tags, screenshot and links.
    id: 'soundcheck',
    name: 'SoundCheck',
    summary: 'An accessibility-focused project on hearing-aid diagnostics.',
    highlights: [],
    tags: [],
    placeholder: true,
  },
]
