export type Role = {
  company: string
  title: string
  timeframe: string
  highlights: string[]
}

// Source of truth: public/resume/Angelina_Deol_Resume.pdf
export const experience: Role[] = [
  {
    company: 'Mamsys',
    title: 'Software Engineer Intern',
    timeframe: 'Jun 2026 – Aug 2026',
    highlights: [
      'Engineered an MCP client that lets LLM agents discover and execute 50+ CRM tools for lead management and sales automation.',
      'Architected an agent orchestration framework with schema validation, multi-step tool calling and session management.',
      'Improved agent reliability by 15% by debugging tool selection and execution failures across 100+ workflow evaluations.',
    ],
  },
  {
    company: 'Mamsys',
    title: 'R&D Software Engineer Intern',
    timeframe: 'Jun 2025 – Aug 2025',
    highlights: [
      'Developed a RAG-based BI document generator that automates lead research and reduced manual effort by about 25%.',
      'Designed a lead scoring framework using business fit, AI readiness and engagement signals.',
      'Implemented an evaluation pipeline using feedback from 100+ sales and marketing stakeholders.',
    ],
  },
  {
    company: 'Techjockey',
    title: 'Software Engineer Intern',
    timeframe: 'Jun 2024 – Aug 2024',
    highlights: [
      'Developed a cross-platform Flutter app serving 1,000+ users.',
      'Architected a reusable Flutter/Dart UI component library.',
      'Reduced app load times by 45% through profiling, widget optimization and caching.',
    ],
  },
]
