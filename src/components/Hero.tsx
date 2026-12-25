import { site } from '../data/site'

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-heading">
      <h1 id="hero-heading">Hey, I’m Angelina!</h1>
      <p className="hero-lead">
        I’m a software engineer and creative developer who enjoys building useful things and
        exploring what’s possible with technology.
      </p>
      <p className="hero-support">
        Studying Computer Science at UIUC. Most recently building tools for AI agents at Mamsys.
      </p>
      <ul className="link-list hero-links">
        <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
        <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        <li><a href={`mailto:${site.email}`}>Email</a></li>
      </ul>
    </section>
  )
}
