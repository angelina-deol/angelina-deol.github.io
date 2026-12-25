const sections = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About Me' },
]

/** Jump links at the top of the work. The first is marked because it sits in that section. */
export function SectionNav() {
  return (
    <nav className="section-nav" aria-label="Sections">
      {sections.map(({ href, label }, i) => (
        <a key={href} href={href} aria-current={i === 0 ? 'location' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  )
}
