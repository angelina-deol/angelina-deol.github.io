import type { CSSProperties } from 'react'
import { experience } from '../data/experience'
import { Tags } from './Tags'

// Each role's stretch of the track covers 12 months at 4 bars a month: the internship, then the
// 9 months between it and the one before.
const BARS = 48
const INTERNSHIP_BARS = 12

function barHeight(index: number) {
  const beat = 0.55 + 0.45 * Math.abs(Math.sin(index * 0.7))
  const detail = 0.6 + 0.4 * Math.abs(Math.sin(index * 12.9898) * Math.cos(index * 4.1))
  return Math.round(beat * detail * 100)
}

/** The internships as sections of one audio track. */
export function Experience() {
  return (
    <div className="container">
      <h2 className="visually-hidden">Experience</h2>
      <ol className="track">
        {experience.map(({ company, title, timeframe, lead, more, tags }, role) => (
          <li key={timeframe} className="track-role">
            <p className="track-date">{timeframe}</p>
            <div className="track-wave" aria-hidden="true">
              {Array.from({ length: BARS }, (_, bar) => {
                const index = role * BARS + bar
                const height = barHeight(index) * (bar < INTERNSHIP_BARS ? 1 : 0.35)
                return <i key={bar} style={{ '--height': `${Math.max(6, height)}%`, '--index': index } as CSSProperties} />
              })}
            </div>
            <div className="track-copy">
              <h3>{company}</h3>
              <p className="track-title">{title}</p>
              <p className="track-lead">
                <strong>{lead.figure}</strong> {lead.text}
              </p>
              {more.map((line) => (
                <p key={line} className="track-more">
                  {line}
                </p>
              ))}
              <Tags items={tags} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
