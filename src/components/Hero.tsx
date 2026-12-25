import type { ReactNode } from 'react'

export function Hero({ children, onSeeWork }: { children: ReactNode; onSeeWork: () => void }) {
  return (
    <section className="hero container" aria-labelledby="hero-heading">
      <h1 id="hero-heading">Hey, I’m Angelina!</h1>
      <p className="hero-lead">I build fun things that make a <span>real-world</span> difference.</p>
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
