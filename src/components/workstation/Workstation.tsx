import { Component, lazy, Suspense, useCallback, useState } from 'react'
import type { ReactNode, RefObject } from 'react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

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
  playing: boolean
  mixOpen: boolean
  mixButtonRef: RefObject<HTMLButtonElement | null>
  onOpenMix: () => void
  onToggleTheme: () => void
}

export function Workstation({ dark, playing, mixOpen, mixButtonRef, onOpenMix, onToggleTheme }: WorkstationProps) {
  const reducedMotion = useReducedMotion()
  const [stageRef, inView] = useInView<HTMLDivElement>()
  const [ready, setReady] = useState(false)
  const [pets, setPets] = useState(0)

  const pet = useCallback(() => setPets((count) => count + 1), [])
  const markReady = useCallback(() => setReady(true), [])
  const markFailed = useCallback(() => setReady(false), [])

  return (
    <div className="workstation">
      <div className="workstation-stage" ref={stageRef}>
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
                  onOpenMix={onOpenMix}
                  onToggleTheme={onToggleTheme}
                  onReady={markReady}
                />
              </div>
            </Suspense>
          </SceneBoundary>
        )}
      </div>
      <div className="workstation-controls" role="group" aria-label="Explore my workstation">
        <button type="button" className="pill" onClick={pet}>
          Pet Coco
        </button>
        <button type="button" className="pill" ref={mixButtonRef} aria-expanded={mixOpen} onClick={onOpenMix}>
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
