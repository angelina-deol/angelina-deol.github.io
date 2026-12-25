import { experience } from '../data/experience'
import type { Focus } from '../data/skills'
import { Highlights } from './Highlights'

export function Experience({ focus }: { focus: Focus }) {
  return (
    <section id="experience" className="section container" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      <ol className="role-list">
        {experience.map((role) => (
          <li key={role.company + role.timeframe} className="split">
            <p className="meta">{role.timeframe}</p>
            <div>
              <h3>{role.company}</h3>
              <p className="role-title">{role.title}</p>
              <Highlights items={role.highlights} focus={focus} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
