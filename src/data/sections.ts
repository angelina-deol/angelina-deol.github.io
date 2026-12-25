export const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About Me' },
] as const

export type SectionId = (typeof sections)[number]['id']

export function isSectionId(value: string): value is SectionId {
  return sections.some(({ id }) => id === value)
}
