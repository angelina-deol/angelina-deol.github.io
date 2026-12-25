import { experience } from '../data/experience'

export function Experience() {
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
              <ul className="highlights">
                {role.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
