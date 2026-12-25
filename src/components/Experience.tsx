import { experience } from '../data/experience'

export function Experience() {
  return (
    <div className="container">
      <h2 className="visually-hidden">Experience</h2>
      <ol className="role-list">
        {experience.map((role) => (
          <li key={role.company + role.timeframe} className="split">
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
          </li>
        ))}
      </ol>
    </div>
  )
}
