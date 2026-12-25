import { useCallback, useEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MixPlayer } from './components/MixPlayer'
import { Projects } from './components/Projects'
import { Workstation } from './components/workstation/Workstation'
import type { Focus } from './data/skills'

function App() {
  const [dark, setDark] = useState(false)
  const [mixOpen, setMixOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [focus, setFocus] = useState<Focus>('all')
  const mixButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  const openMix = useCallback(() => setMixOpen(true), [])
  const toggleTheme = useCallback(() => setDark((current) => !current), [])
  const closeMix = () => {
    setMixOpen(false)
    setPlaying(false)
    mixButton.current?.focus({ preventScroll: true })
  }

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero>
          <Workstation
            dark={dark}
            playing={playing}
            mixOpen={mixOpen}
            mixButtonRef={mixButton}
            onOpenMix={openMix}
            onToggleTheme={toggleTheme}
          />
        </Hero>
        <Projects focus={focus} onFocusChange={setFocus} />
        <Experience focus={focus} />
        <About />
        <Contact />
      </main>
      <Footer />
      {mixOpen && <MixPlayer playing={playing} onPlayingChange={setPlaying} onClose={closeMix} />}
    </div>
  )
}

export default App
