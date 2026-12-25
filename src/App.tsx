import { useCallback, useEffect, useState } from 'react'
import { listenForClicks } from './clickSound'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Sections } from './components/Sections'
import { Workstation } from './components/workstation/Workstation'
import { isSectionId } from './data/sections'
import type { SectionId } from './data/sections'

const panels = { projects: <Projects />, experience: <Experience />, about: <About /> }

function sectionFromUrl() {
  const id = window.location.hash.slice(1)
  return isSectionId(id) ? id : null
}

function scrollToSections() {
  document.getElementById('sections')?.scrollIntoView()
}

function App() {
  const [dark, setDark] = useState(false)
  const [section, setSection] = useState<SectionId>(() => sectionFromUrl() ?? 'projects')
  const toggleTheme = useCallback(() => setDark((current) => !current), [])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  useEffect(() => listenForClicks(), [])

  // Links such as /#experience open the right section, on load and afterwards
  useEffect(() => {
    if (sectionFromUrl()) scrollToSections()
    const onHashChange = () => {
      const id = sectionFromUrl()
      if (!id) return
      setSection(id)
      scrollToSections()
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const selectSection = (id: SectionId) => {
    setSection(id)
    window.history.replaceState(null, '', `#${id}`)
  }
  const goToSection = (id: SectionId) => {
    selectSection(id)
    scrollToSections()
  }

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header onNavigate={goToSection} />
      <main id="main" tabIndex={-1}>
        <Hero onSeeWork={() => goToSection('projects')}>
          <Workstation dark={dark} onToggleTheme={toggleTheme} />
        </Hero>
        <Sections active={section} onSelect={selectSection} panels={panels} />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
