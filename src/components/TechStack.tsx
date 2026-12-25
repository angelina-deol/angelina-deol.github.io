import { useEffect, useRef, useState } from 'react'
import { stack } from '../data/stack'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'

const PIXELS_PER_SECOND = 36
const ARROW_STEP = 288
const SWIPE_REST = 1500 // ms to wait after the visitor scrolls the list themselves

function Tools({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined}>
      {stack.map(({ name, color, path }) => (
        <li key={name}>
          <svg viewBox="0 0 24 24" fill={color} aria-hidden="true">
            <path d={path} />
          </svg>
          {name}
        </li>
      ))}
    </ul>
  )
}

/** A list of tools that drifts sideways in a loop. The second copy makes the loop seamless. */
export function TechStack() {
  const reducedMotion = useReducedMotion()
  const [rootRef, inView] = useInView<HTMLDivElement>()
  const [paused, setPaused] = useState(false)
  const track = useRef<HTMLDivElement>(null)
  const hovered = useRef(false)
  const pendingStep = useRef(0)

  useEffect(() => {
    const element = track.current
    if (!element || !inView) return
    let position = element.scrollLeft
    let written = position
    let restUntil = 0
    let last = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const seconds = Math.min((now - last) / 1000, 0.05)
      last = now
      // The visitor swiped or scrolled the list: follow them, then carry on
      if (Math.abs(element.scrollLeft - written) > 1.5) {
        position = element.scrollLeft
        written = position
        restUntil = now + SWIPE_REST
      }
      const eased = reducedMotion ? pendingStep.current : pendingStep.current * Math.min(1, seconds * 8)
      pendingStep.current -= eased
      const drifting = !paused && !reducedMotion && !hovered.current && now > restUntil
      const move = eased + (drifting ? PIXELS_PER_SECOND * seconds : 0)
      if (Math.abs(move) > 0.001) {
        const loop = element.scrollWidth / 2
        position = (position + move + loop) % loop
        element.scrollLeft = position
        written = element.scrollLeft
      }
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [inView, paused, reducedMotion])

  const step = (direction: 1 | -1) => {
    pendingStep.current += direction * ARROW_STEP
  }

  return (
    <div ref={rootRef}>
      <div className="stack-header">
        <h3 className="about-label">Tech stack</h3>
        {!reducedMotion && (
          <button
            type="button"
            className="icon-button"
            aria-label={paused ? 'Play tech stack scrolling' : 'Pause tech stack scrolling'}
            onClick={() => setPaused(!paused)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {paused ? <path className="solid" d="M8 5l11 7-11 7z" /> : <path d="M8 6v12M16 6v12" />}
            </svg>
          </button>
        )}
      </div>
      <div
        className="stack"
        onPointerEnter={(event) => (hovered.current = event.pointerType === 'mouse')}
        onPointerLeave={() => (hovered.current = false)}
      >
        <div className="stack-track" ref={track} role="group" aria-label="Tech stack" tabIndex={0}>
          <Tools />
          <Tools copy />
        </div>
        <button type="button" className="icon-button" aria-label="Previous tools" onClick={() => step(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6" /></svg>
        </button>
        <button type="button" className="icon-button" aria-label="Next tools" onClick={() => step(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  )
}
