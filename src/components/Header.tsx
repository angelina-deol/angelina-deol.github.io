import { site } from '../data/site'

export function Header() {
  return (
    <header className="header">
      <div className="header-inner container">
        <a className="wordmark" href="#top">
          {site.name}
        </a>
        <nav aria-label="Main">
          <ul className="link-list">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#about">About Me</a></li>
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
