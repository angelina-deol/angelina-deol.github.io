import { site } from '../data/site'

export function Contact() {
  return (
    <section id="contact" className="section container split" aria-labelledby="contact-heading">
      <h2 id="contact-heading">Contact</h2>
      <div>
        <a className="contact-email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <ul className="link-list">
          <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={site.resume} target="_blank" rel="noreferrer">Résumé</a></li>
        </ul>
      </div>
    </section>
  )
}
