import { site } from '../data/site'
import { brandIcons } from '../data/stack'
import { TechStack } from './TechStack'

const cards = [
  {
    name: 'Résumé',
    detail: 'View PDF',
    href: site.resume,
    color: '#b96d54',
    icon: <path className="line" d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5" />,
  },
  {
    name: 'Email',
    detail: site.email,
    href: `mailto:${site.email}`,
    color: '#4f7f88',
    icon: <path className="line" d="M3.5 6h17v12h-17zM4 6.5l8 6.5 8-6.5" />,
  },
  {
    name: 'LinkedIn',
    detail: site.linkedin.replace('https://linkedin.com/', ''),
    href: site.linkedin,
    color: '#0a66c2',
    icon: <path d={brandIcons.linkedin} />,
  },
  {
    name: 'GitHub',
    detail: site.github.replace('https://github.com/', ''),
    href: site.github,
    color: '#242426',
    icon: <path d={brandIcons.github} />,
  },
]

/** `contactId` makes the cards the target of the Contact link while this section is showing. */
export function About({ contactId }: { contactId?: string }) {
  return (
    <div className="container about">
      <div className="about-copy">
        <div>
          <p className="about-label">About me</p>
          <h2>{site.name}</h2>
        </div>
        {/* TODO(Angelina): draft text, edit freely */}
        <div className="about-text">
          <p>
            I study Computer Science at UIUC and like building software people can actually use. Most
            recently I worked on tools for AI agents at Mamsys.
          </p>
          <p>
            Outside of building software, I spend my time DJing, playing guitar and piano, learning
            new dance choreographies, and exploring game design. I love experimenting with different
            forms of creativity, whether that’s through music, movement, or making something from
            scratch.
          </p>
        </div>
        <div>
          <h3 className="about-label">Aspiration</h3>
          <p className="about-aspiration">Build fun things that make a real-world difference</p>
        </div>
        <TechStack />
        <div id={contactId}>
          <h3 className="about-label">Résumé & contact</h3>
          <ul className="contact-cards">
            {cards.map(({ name, detail, href, color, icon }) => (
              <li key={name}>
                <a href={href} {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}>
                  <span className="contact-icon" style={{ background: color }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
                  </span>
                  <span className="contact-text">
                    <strong>{name}</strong>
                    <span>{detail}</span>
                  </span>
                  <svg className="contact-arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {site.portrait ? (
        <img className="about-portrait" src={site.portrait} alt={site.name} />
      ) : (
        <div className="about-portrait is-placeholder">Photo of Angelina goes here</div>
      )}
    </div>
  )
}
