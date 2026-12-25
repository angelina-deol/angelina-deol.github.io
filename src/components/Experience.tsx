import type { CSSProperties } from 'react'
import { experience } from '../data/experience'
import type { Role } from '../data/experience'
import { useInView } from '../hooks/useInView'

function RoleCard({ role, index }: { role: Role; index: number }) {
  const [ref, entered] = useInView<HTMLLIElement>({ once: true, threshold: 0.1 })

  return (
    <li ref={ref}>
      <div
        className={entered ? 'role-card split is-entered' : 'role-card split'}
        style={{ '--index': index } as CSSProperties}
      >
        <p className="meta">{role.timeframe}</p>
        <div>
          <h3>{role.company}</h3>
          <p className="role-title">{role.title}</p>
          <ul className="highlights">
            {role.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  )
}

export function Experience() {
  return (
    <div className="container">
      <h2 className="visually-hidden">Experience</h2>
      <ol className="role-list">
        {experience.map((role, index) => (
          <RoleCard key={role.company + role.timeframe} role={role} index={index} />
        ))}
      </ol>
    </div>
  )
}
