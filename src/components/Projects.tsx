import { projects } from '../data/projects'
import type { Focus } from '../data/skills'
import { ProjectCard } from './ProjectCard'
import { SkillFocus } from './SkillFocus'

export function Projects({ focus, onFocusChange }: { focus: Focus; onFocusChange: (focus: Focus) => void }) {
  return (
    <section id="work" className="work container" aria-labelledby="work-heading">
      <div className="work-header">
        <h2 id="work-heading">Selected work</h2>
        <SkillFocus focus={focus} onChange={onFocusChange} />
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} focus={focus} />
        ))}
      </div>
    </section>
  )
}
