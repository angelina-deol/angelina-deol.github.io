export type Skill = 'software' | 'ai'
export type Focus = Skill | 'all'

/** A line of content, plus the skill areas it demonstrates. */
export type Highlight = { text: string; skills: Skill[] }

// Add Game Design and Music & Creative Technology once there are projects to show for them.
export const focusOptions: { id: Focus; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'software', label: 'Software engineering' },
  { id: 'ai', label: 'AI & technology' },
]
