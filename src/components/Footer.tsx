import { site } from '../data/site'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer container">
      <p>
        © {year} {site.name}
      </p>
      <a href="#top">Back to top</a>
    </footer>
  )
}
