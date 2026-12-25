import type { Project } from '../data/projects'

export function ProjectCard({ project }: { project: Project }) {
  const { name, summary, timeframe, highlights, tags, image, github, live, placeholder } = project

  return (
    <article className="project">
      <div className="project-media">
        {image ? (
          <img src={image.src} alt={image.alt} width={1200} height={750} loading="lazy" />
        ) : (
          <p>Screenshot to come</p>
        )}
      </div>
      <div className="project-body">
        <h3>{name}</h3>
        {timeframe && <p className="meta">{timeframe}</p>}
        <p>{summary}</p>
        {placeholder && <p className="meta">Full write-up coming soon.</p>}
        {highlights.length > 0 && (
          <ul className="highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {tags.length > 0 && (
          <ul className="tags" aria-label="Technologies">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        {(live || github) && (
          <ul className="link-list">
            {live && (
              <li>
                <a href={live} target="_blank" rel="noreferrer" aria-label={`${name} live demo`}>
                  Live demo
                </a>
              </li>
            )}
            {github && (
              <li>
                <a href={github} target="_blank" rel="noreferrer" aria-label={`${name} on GitHub`}>
                  GitHub
                </a>
              </li>
            )}
          </ul>
        )}
      </div>
    </article>
  )
}
