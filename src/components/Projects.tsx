import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { SectionNav } from './SectionNav'

export function Projects() {
  return (
    <section id="projects" className="work container" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="visually-hidden">
        Projects
      </h2>
      <SectionNav />
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
