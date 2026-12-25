import type { ReactNode } from 'react'
import { site } from '../data/site'

export function Hero({ children, onSeeWork }: { children: ReactNode; onSeeWork: () => void }) {
  return (
    <section className="hero container" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <div>
          <h1 id="hero-heading">Hey, I’m Angelina!</h1>
          <p className="hero-lead">I build fun things that make a real-world difference.</p>
        </div>
        <div>
          <p className="hero-support">
            Software engineer and creative developer studying Computer Science at UIUC. Most
            recently, building tools for AI agents at Mamsys.
          </p>
          <ul className="link-list hero-links">
            <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={site.resume} target="_blank" rel="noreferrer">Résumé</a></li>
            <li><a href={`mailto:${site.email}`}>Email</a></li>
          </ul>
        </div>
      </div>
      {children}
      <a
        className="scroll-prompt"
        href="#projects"
        onClick={(event) => {
          event.preventDefault()
          onSeeWork()
        }}
      >
        scroll for all my work <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}
