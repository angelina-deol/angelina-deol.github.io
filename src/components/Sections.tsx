import { useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { sections } from '../data/sections'
import type { SectionId } from '../data/sections'
import { useReducedMotion } from '../hooks/useReducedMotion'

type SectionsProps = {
  active: SectionId
  onSelect: (id: SectionId) => void
  panels: Record<SectionId, ReactNode>
}

const indexOf = (id: SectionId) => sections.findIndex((section) => section.id === id)

/** Tabs whose panels push each other sideways. */
export function Sections({ active, onSelect, panels }: SectionsProps) {
  const tabs = useRef<Partial<Record<SectionId, HTMLButtonElement | null>>>({})
  const reducedMotion = useReducedMotion()
  const [shown, setShown] = useState(active)
  const [leaving, setLeaving] = useState<SectionId | null>(null)

  // Remember which panel is on its way out while the new one pushes in
  if (shown !== active) {
    setLeaving(reducedMotion ? null : shown)
    setShown(active)
  }

  const direction = leaving && indexOf(active) < indexOf(leaving) ? 'back' : 'forward'

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = sections[(indexOf(active) + step + sections.length) % sections.length].id
    onSelect(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="sections" className="sections" aria-label="Projects, experience and about me">
      <div className="section-tabs" role="tablist" aria-label="Sections" onKeyDown={onKeyDown}>
        <span className="section-thumb" style={{ translate: `${indexOf(active) * 100}% 0` }} aria-hidden="true" />
        {sections.map(({ id, label }) => (
          <button
            key={id}
            ref={(element) => {
              tabs.current[id] = element
            }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-controls={`panel-${id}`}
            aria-selected={id === active}
            tabIndex={id === active ? 0 : -1}
            onClick={() => onSelect(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={leaving ? `section-panels is-moving is-${direction}` : 'section-panels'}>
        {sections.map(({ id }) => {
          const isLeaving = id === leaving && id !== active
          return (
            <div
              key={id}
              id={`panel-${id}`}
              role="tabpanel"
              aria-labelledby={`tab-${id}`}
              className={isLeaving ? 'section-panel is-leaving' : 'section-panel'}
              hidden={id !== active && !isLeaving}
              inert={isLeaving}
              onAnimationEnd={(event) => {
                if (event.target === event.currentTarget && id === active) setLeaving(null)
              }}
            >
              {panels[id]}
            </div>
          )
        })}
      </div>
    </section>
  )
}
