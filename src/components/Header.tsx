import { sections } from '../data/sections'
import type { SectionId } from '../data/sections'
import { site } from '../data/site'

export function Header({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  return (
    <header className="header">
      <div className="header-inner container">
        <a className="wordmark" href="#top">
          {site.name}
        </a>
        <nav aria-label="Main">
          <ul className="link-list">
            {sections.map(({ id, label }) => (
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
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
