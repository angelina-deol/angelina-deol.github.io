import type { ReactNode } from 'react'
import { site } from '../data/site'

export function Hero({ children, onSeeWork }: { children: ReactNode; onSeeWork: () => void }) {
  return (
    <section className="hero container" aria-labelledby="hero-heading">
      <h1 id="hero-heading">Hey, I’m Angelina!</h1>
      <div className="hero-intro">
        <p className="hero-lead">I build AI you can trust, and have fun using.</p>
        <p className="hero-status">{site.status}</p>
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
