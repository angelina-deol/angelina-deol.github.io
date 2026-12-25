import { site } from '../data/site'

export function Header() {
  return (
    <header className="header container">
      <a className="wordmark" href="#top">
        {site.name}
      </a>
      <nav aria-label="Main">
        <ul className="link-list">
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li>
            <a href={site.resume} target="_blank" rel="noreferrer">Résumé</a>
          </li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  )
}
