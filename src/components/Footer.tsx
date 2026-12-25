import { site } from '../data/site'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer container">
      <p>
        © {year} {site.name}
      </p>
      <p className="model-credit">
        DJ controller model:{' '}
        <a href="https://sketchfab.com/3d-models/dj-mixer-lowpoly-215fb974ed904361ae3d3db8e1a8fc97">DJ Mixer Lowpoly</a>{' '}
        by gusnk (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, modified)
      </p>
      <a href="#top">Back to top</a>
    </footer>
  )
}
