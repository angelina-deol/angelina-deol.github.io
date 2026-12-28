import { useState } from 'react'
import type { ComponentType } from 'react'
import type { Project } from '../data/projects'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Tags } from './Tags'
import { AurivoDemo } from './widgets/AurivoDemo'
import { ClearAidDemo } from './widgets/ClearAidDemo'
import { FindingsDemo } from './widgets/FindingsDemo'
import { InterviewDemo } from './widgets/InterviewDemo'

const demos: Record<string, ComponentType<{ playing: boolean; onTakeOver: () => void }>> = {
  audiogram: FindingsDemo,
  aurivo: AurivoDemo,
  clearaid: ClearAidDemo,
  interviewos: InterviewDemo,
}

export function ProjectCard({ project }: { project: Project }) {
  const { id, name, summary, tags, screenshot, github, live, placeholder } = project
  const Demo = demos[id]
  const reducedMotion = useReducedMotion()
  const [stageRef, onScreen] = useInView<HTMLDivElement>({ threshold: 0.35 })
  const [showApp, setShowApp] = useState(false)
  const [paused, setPaused] = useState(false)
  const playing = onScreen && !paused && !reducedMotion && !showApp

  return (
    <article id={id} className={placeholder ? 'project is-placeholder' : 'project'}>
      {Demo && (
        <div ref={stageRef} className={`stage stage-${id}`}>
          <div className="stage-content">
            {showApp && screenshot ? (
              <img src={screenshot.src} alt={screenshot.alt} width={1200} height={750} />
            ) : (
              <Demo playing={playing} onTakeOver={() => setPaused(true)} />
            )}
          </div>
          <div className="stage-tools">
            {screenshot ? (
              <div className="segmented" role="group" aria-label={`${name} preview`}>
                <button type="button" aria-pressed={!showApp} onClick={() => setShowApp(false)}>
                  How it works
                </button>
                <button type="button" aria-pressed={showApp} onClick={() => setShowApp(true)}>
                  The app
                </button>
              </div>
            ) : (
              <div className="segmented">
                <span className="segmented-label">Findings</span>
              </div>
            )}
            {!showApp && !reducedMotion && (
              <button
                type="button"
                className="icon-button"
                aria-label={paused ? `Play ${name} animation` : `Pause ${name} animation`}
                onClick={() => setPaused(!paused)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {paused ? <path className="solid" d="M8 5l11 7-11 7z" /> : <path d="M8 6v12M16 6v12" />}
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
      <div className="project-body">
        <div className="project-title">
          <h3>{name}</h3>
          {tags.length > 0 && <Tags items={tags} />}
          {(live || github) && (
            <ul className="link-list">
              {live && (
                <li>
                  <a href={live} target="_blank" rel="noreferrer" aria-label={`${name} live demo`}>Live demo</a>
                </li>
              )}
              {github && (
                <li>
                  <a href={github} target="_blank" rel="noreferrer" aria-label={`${name} on GitHub`}>GitHub</a>
                </li>
              )}
            </ul>
          )}
        </div>
        <p className="project-summary">{summary}</p>
        {placeholder && <p className="meta">In progress. Full write-up coming soon.</p>}
      </div>
    </article>
  )
}
