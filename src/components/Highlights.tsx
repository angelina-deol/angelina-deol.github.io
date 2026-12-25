import type { Focus, Highlight } from '../data/skills'

/** Bullet list that emphasises the lines matching the chosen skill focus. Nothing is ever hidden. */
export function Highlights({ items, focus }: { items: Highlight[]; focus: Focus }) {
  return (
    <ul className="highlights">
      {items.map(({ text, skills }) => (
        <li key={text} data-match={focus === 'all' ? undefined : skills.includes(focus)}>
          {text}
        </li>
      ))}
    </ul>
  )
}
