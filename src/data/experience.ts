export type Role = {
  company: string
  title: string
  timeframe: string
  /** The one result to remember, shown large. */
  lead: { figure: string; text: string }
  more: string[]
  tags: string[]
}

// Source of truth: public/resume/Angelina_Deol_Resume.pdf. Newest first; each role is a June to
// August internship, one year apart, which is what the track in Experience.tsx is drawn from.
export const experience: Role[] = [
  {
    company: 'Mamsys',
    title: 'Software Engineer Intern',
    timeframe: 'Jun – Aug 2026',
    lead: { figure: '50+', text: 'CRM tools that AI agents can discover and run, through an MCP client I engineered.' },
    more: [
      'Made agents 15% more reliable by debugging failures across 100+ workflow evaluations.',
      'Architected the framework that orchestrates them, from schema validation to multi-step tool calls.',
    ],
    tags: ['MCP', 'LLM agents'],
  },
  {
    company: 'Mamsys',
    title: 'R&D Software Engineer Intern',
    timeframe: 'Jun – Aug 2025',
    lead: { figure: '~25%', text: 'less manual effort in lead research, with a RAG-based document generator.' },
    more: [
      'Built an evaluation pipeline on feedback from 100+ sales and marketing stakeholders.',
      'Designed a lead scoring framework from business fit, AI readiness and engagement.',
    ],
    tags: ['RAG', 'Evaluation'],
  },
  {
    company: 'Techjockey',
    title: 'Software Engineer Intern',
    timeframe: 'Jun – Aug 2024',
    lead: { figure: '45%', text: 'shorter app load times, through profiling, widget optimization and caching.' },
    more: [
      'Developed a cross-platform app serving 1,000+ users.',
      'Architected a reusable UI component library.',
    ],
    tags: ['Flutter', 'Dart'],
  },
]
