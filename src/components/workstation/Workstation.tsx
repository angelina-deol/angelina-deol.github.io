import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { playPug } from '../../sounds'
import { MixPlayer } from '../MixPlayer'
import type { ViewName } from './sceneConfig'

/** Time for Coco's bounce and heart to finish before the camera leaves, in ms. */
const AFFECTION_TIME = 1500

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
  const [view, setView] = useState<ViewName>('room')
  const [playRequest, setPlayRequest] = useState(0)
  const mixButton = useRef<HTMLButtonElement>(null)
  const leaveTimer = useRef<number>(undefined)

  const pet = useCallback(() => {
    setPets((count) => count + 1)
    playPug()
  }, [])
  const markReady = useCallback(() => setReady(true), [])
  const markFailed = useCallback(() => setReady(false), [])

  // The camera goes to Coco, he reacts once it arrives, then it returns by itself
  const visitCoco = useCallback(() => {
    if (view === 'coco') return
    if (ready) setView('coco')
    else pet()
  }, [view, ready, pet])
  const arrive = useCallback(
    (reached: ViewName) => {
      if (reached !== 'coco') return
      pet()
      leaveTimer.current = window.setTimeout(() => setView('room'), AFFECTION_TIME)
    },
    [pet],
  )
  useEffect(() => () => window.clearTimeout(leaveTimer.current), [])

  const sitAtDecks = useCallback(() => {
    window.clearTimeout(leaveTimer.current)
    setMixOpen(true)
    setView('decks')
    setPlayRequest((count) => count + 1)
  }, [])
  const standUp = useCallback(() => setView('room'), [])
  const closeMix = () => {
    setMixOpen(false)
    if (view === 'decks') setView('room')
    setPlaying(false)
    mixButton.current?.focus({ preventScroll: true })
  }

  return (
    <div className="workstation">
      <div className={view !== 'room' && ready ? 'workstation-stage is-close-up' : 'workstation-stage'} ref={stageRef}>
        <img
          className={ready ? 'workstation-poster is-hidden' : 'workstation-poster'}
          src={dark ? '/images/workstation-night.webp' : '/images/workstation-light.webp'}
          alt="Isometric 3D workstation: a wooden desk with a code editor on the monitor and a DJ controller, a floor lamp, and Coco the black pug sitting on a terracotta rug beside the chair"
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
                  onPet={visitCoco}
                  view={view}
                  onArrive={arrive}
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
            floating={view === 'decks' && ready && inView}
            onPlayingChange={setPlaying}
            onStandUp={standUp}
            onClose={closeMix}
          />
        )}
      </div>
      <div className="workstation-controls" role="group" aria-label="Explore my workstation">
        <button type="button" className="pill" onClick={visitCoco}>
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
