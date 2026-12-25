import { Component, lazy, Suspense, useCallback, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { MixPlayer } from '../MixPlayer'

const WorkstationScene = lazy(() => import('./WorkstationScene'))

const hasWebGL = (() => {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
})()

/** Keeps the still image on screen if the 3D scene fails to load or render. */
class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

type WorkstationProps = {
  dark: boolean
  onToggleTheme: () => void
}

export function Workstation({ dark, onToggleTheme }: WorkstationProps) {
  const reducedMotion = useReducedMotion()
  const [stageRef, inView] = useInView<HTMLDivElement>()
  const [ready, setReady] = useState(false)
  const [pets, setPets] = useState(0)
  const [mixOpen, setMixOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [atDecks, setAtDecks] = useState(false)
  const [playRequest, setPlayRequest] = useState(0)
  const mixButton = useRef<HTMLButtonElement>(null)

  const pet = useCallback(() => setPets((count) => count + 1), [])
  const markReady = useCallback(() => setReady(true), [])
  const markFailed = useCallback(() => setReady(false), [])

  const sitAtDecks = useCallback(() => {
    setMixOpen(true)
    setAtDecks(true)
    setPlayRequest((count) => count + 1)
  }, [])
  const standUp = useCallback(() => setAtDecks(false), [])
  const closeMix = () => {
    setMixOpen(false)
    setAtDecks(false)
    setPlaying(false)
    mixButton.current?.focus({ preventScroll: true })
  }

  return (
    <div className="workstation">
      <div className={atDecks && ready ? 'workstation-stage is-at-decks' : 'workstation-stage'} ref={stageRef}>
        <img
          className={ready ? 'workstation-poster is-hidden' : 'workstation-poster'}
          src={dark ? '/images/workstation-night.webp' : '/images/workstation-light.webp'}
          alt="Isometric 3D workstation: a wooden desk with a code editor on the monitor and a DJ controller, a floor lamp, and Coco the black pug sitting on a red rug beside the chair"
          width={1168}
          height={800}
        />
        {hasWebGL && (
          <SceneBoundary onError={markFailed}>
            <Suspense fallback={null}>
              <div className={ready ? 'workstation-canvas is-ready' : 'workstation-canvas'}>
                <WorkstationScene
                  dark={dark}
                  playing={playing && !reducedMotion}
                  pets={pets}
                  reducedMotion={reducedMotion}
                  active={inView}
                  onPet={pet}
                  atDecks={atDecks}
                  onOpenMix={sitAtDecks}
                  onToggleTheme={onToggleTheme}
                  onReady={markReady}
                />
              </div>
            </Suspense>
          </SceneBoundary>
        )}
        {mixOpen && (
          <MixPlayer
            playRequest={playRequest}
            playing={playing}
            floating={atDecks && ready && inView}
            onPlayingChange={setPlaying}
            onStandUp={standUp}
            onClose={closeMix}
          />
        )}
      </div>
      <div className="workstation-controls" role="group" aria-label="Explore my workstation">
        <button type="button" className="pill" onClick={pet}>
          Pet Coco
        </button>
        <button type="button" className="pill" ref={mixButton} aria-expanded={mixOpen} onClick={sitAtDecks}>
          Listen to my latest mix
        </button>
        <button type="button" className="pill" aria-pressed={dark} aria-label="Night mode" onClick={onToggleTheme}>
          {dark ? 'Turn the lamp off' : 'Turn the lamp on'}
        </button>
      </div>
      <p className="visually-hidden" role="status">
        {pets > 0 && `Coco enjoyed that. Petted ${pets} ${pets === 1 ? 'time' : 'times'}.`}
      </p>
    </div>
  )
}
