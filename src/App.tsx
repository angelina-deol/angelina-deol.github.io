import { useCallback, useEffect, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Workstation } from './components/workstation/Workstation'

function App() {
  const [dark, setDark] = useState(false)
  const toggleTheme = useCallback(() => setDark((current) => !current), [])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero>
          <Workstation dark={dark} onToggleTheme={toggleTheme} />
        </Hero>
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
