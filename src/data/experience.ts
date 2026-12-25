import type { Highlight } from './skills'

export type Role = {
  company: string
  title: string
  timeframe: string
  highlights: Highlight[]
}

// Source of truth: public/resume/Angelina_Deol_Resume.pdf
export const experience: Role[] = [
  {
    company: 'Mamsys',
    title: 'Software Engineer Intern',
    timeframe: 'Jun 2026 – Aug 2026',
    highlights: [
      {
        text: 'Engineered an MCP client that lets LLM agents discover and execute 50+ CRM tools for lead management and sales automation.',
        skills: ['software', 'ai'],
      },
      {
        text: 'Architected an agent orchestration framework with schema validation, multi-step tool calling and session management.',
        skills: ['software', 'ai'],
      },
      {
        text: 'Improved agent reliability by 15% by debugging tool selection and execution failures across 100+ workflow evaluations.',
        skills: ['software', 'ai'],
      },
    ],
  },
  {
    company: 'Mamsys',
    title: 'R&D Software Engineer Intern',
    timeframe: 'Jun 2025 – Aug 2025',
    highlights: [
      {
        text: 'Developed a RAG-based BI document generator that automates lead research and reduced manual effort by about 25%.',
        skills: ['ai'],
      },
      {
        text: 'Designed a lead scoring framework using business fit, AI readiness and engagement signals.',
        skills: ['ai'],
      },
      {
        text: 'Implemented an evaluation pipeline using feedback from 100+ sales and marketing stakeholders.',
        skills: ['ai'],
      },
    ],
  },
  {
    company: 'Techjockey',
    title: 'Software Engineer Intern',
    timeframe: 'Jun 2024 – Aug 2024',
    highlights: [
      {
        text: 'Developed a cross-platform Flutter app serving 1,000+ users.',
        skills: ['software'],
      },
      {
        text: 'Architected a reusable Flutter/Dart UI component library.',
        skills: ['software'],
      },
      {
        text: 'Reduced app load times by 45% through profiling, widget optimization and caching.',
        skills: ['software'],
      },
    ],
  },
]
