export type Project = {
  name: string
  summary: string
  timeframe?: string
  highlights: string[]
  tags: string[]
  image?: { src: string; alt: string }
  github?: string
  live?: string
  /** Marks an entry whose details have not been supplied yet. */
  placeholder?: boolean
}

// Source of truth: public/resume/Angelina_Deol_Resume.pdf
export const projects: Project[] = [
  {
    name: 'Aurivo',
    summary:
      'A voice deepfake detection platform that explains its verdicts with forensic reports.',
    timeframe: 'Jul 2026 – Sep 2026',
    highlights: [
      'Plots graph-attention weights on spectrograms to show which audio regions influenced each prediction.',
      'Runs inference in isolated subprocesses with timeout recovery, backed by 50 automated integration tests.',
    ],
    tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'PyTorch', 'Docker'],
    image: {
      src: '/images/projects/aurivo.jpg',
      alt: 'Aurivo home page with options to upload a recording or record live audio',
    },
    github: 'https://github.com/angelina-deol/Aurivo',
    live: 'https://aurivo-ai.vercel.app/',
  },
  {
    name: 'InterviewOS',
    summary:
      'An AI interview simulator that reads a candidate’s GitHub repos and résumé to ask questions about their own work.',
    timeframe: 'Aug 2025 – Sep 2025',
    highlights: [
      'Offers technical, behavioral and project modes, with real-time scoring for communication gaps.',
      'Stores sessions and response history in SQLite so answers can be tracked and re-scored across attempts.',
    ],
    tags: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'SQLite', 'Groq API', 'GitHub API'],
    image: {
      src: '/images/projects/interviewos.jpg',
      alt: 'InterviewOS home page introducing an AI interviewer that reads your code',
    },
    github: 'https://github.com/angelina-deol/InterviewOS',
    live: 'https://tech-interview-os.vercel.app/',
  },
  {
    // TODO(Angelina): add summary, timeframe, highlights, tags, image and links.
    name: 'SoundCheck',
    summary: 'An accessibility-focused project on hearing-aid diagnostics.',
    highlights: [],
    tags: [],
    placeholder: true,
  },
]
