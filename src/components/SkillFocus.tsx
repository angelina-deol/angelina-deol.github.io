import { focusOptions } from '../data/skills'
import type { Focus } from '../data/skills'

export function SkillFocus({ focus, onChange }: { focus: Focus; onChange: (focus: Focus) => void }) {
  return (
    <div className="skill-focus" role="group" aria-label="Highlight my work by skill">
      {focusOptions.map(({ id, label }) => (
        <button key={id} type="button" aria-pressed={focus === id} onClick={() => onChange(id)}>
          {label}
        </button>
      ))}
    </div>
  )
}
