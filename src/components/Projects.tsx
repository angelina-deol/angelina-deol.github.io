import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return (
    <section id="work" className="section container" aria-labelledby="work-heading">
      <h2 id="work-heading">Selected work</h2>
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}
