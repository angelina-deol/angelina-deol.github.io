import { useCallback, useEffect, useState } from 'react'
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
import { useSystemDark } from './hooks/useSystemDark'
import { listenForClicks } from './sounds'

function sectionFromUrl() {
  const id = window.location.hash.slice(1)
  return isSectionId(id) ? id : null
}

function scrollToSections() {
  document.getElementById('sections')?.scrollIntoView()
}

function App() {
  // Follows the visitor's system theme until they use the lamp
  const systemDark = useSystemDark()
  const [chosenDark, setChosenDark] = useState<boolean | null>(null)
  const dark = chosenDark ?? systemDark
  const [section, setSection] = useState<SectionId>(() => sectionFromUrl() ?? 'projects')
  const toggleTheme = useCallback(() => setChosenDark(!dark), [dark])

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

  // About Me has its own contact cards, so the Contact section would only repeat them
  const onAbout = section === 'about'
  const panels = {
    projects: <Projects />,
    experience: <Experience />,
    about: <About contactId={onAbout ? 'contact' : undefined} />,
  }

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header onNavigate={goToSection} />
      <main id="main" tabIndex={-1}>
        <Hero onSeeWork={() => goToSection('projects')}>
          <Workstation dark={dark} onToggleTheme={toggleTheme} />
        </Hero>
        {/* About Me is sized to fit one screen, so bring all of it into view */}
        <Sections active={section} onSelect={(id) => (id === 'about' ? goToSection(id) : selectSection(id))} panels={panels} />
        {!onAbout && <Contact />}
      </main>
      <Footer />
    </div>
  )
}

export default App
