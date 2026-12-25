export type Project = {
  id: string
  name: string
  summary: string
  /** The major technologies only, so they fit beside the name. */
  tags: string[]
  screenshot?: { src: string; alt: string }
  github?: string
  live?: string
  /** Marks an entry whose details have not been supplied yet. */
  placeholder?: boolean
}

// Sources of truth: public/resume/Angelina_Deol_Resume.pdf and each project's README.
export const projects: Project[] = [
  {
    id: 'interviewos',
    name: 'InterviewOS',
    summary: 'An AI interviewer that reads your repos and résumé, then asks about your own work.',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'SQLite'],
    screenshot: {
      src: '/images/projects/interviewos.jpg',
      alt: 'InterviewOS home page introducing an AI interviewer that reads your code',
    },
    github: 'https://github.com/angelina-deol/InterviewOS',
    live: 'https://tech-interview-os.vercel.app/',
  },
  {
    id: 'aurivo',
    name: 'Aurivo',
    summary: 'Voice deepfake detection that shows its reasoning, not just a verdict.',
    tags: ['React', 'FastAPI', 'PyTorch', 'PostgreSQL'],
    screenshot: {
      src: '/images/projects/aurivo.jpg',
      alt: 'Aurivo home page with options to upload a recording or record live audio',
    },
    github: 'https://github.com/angelina-deol/Aurivo',
    live: 'https://aurivo-ai.vercel.app/',
  },
  {
    // TODO(Angelina): add tagline, tags, screenshot and links.
    id: 'soundcheck',
    name: 'SoundCheck',
    summary: 'An accessibility-focused project on hearing-aid diagnostics.',
    tags: [],
    placeholder: true,
  },
]
