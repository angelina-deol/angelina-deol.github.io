import type { SectionId } from '../data/sections'
import { site } from '../data/site'

// Experience is one tab away once visitors reach the work section
const links: { id: SectionId; label: string }[] = [
  { id: 'projects', label: 'My Work' },
  { id: 'about', label: 'About Me' },
]

export function Header({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  return (
    <header className="header">
      <div className="header-inner container">
        <div className="header-name">
          <a className="wordmark" href="#top">
            {site.name}
          </a>
          <p className="header-status">{site.status}</p>
        </div>
        <nav aria-label="Main">
          <ul className="link-list">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate(id)
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.resume} target="_blank" rel="noreferrer">Résumé</a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
