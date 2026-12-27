import { useEffect, useState } from 'react'

// Every number comes from outputs/results.json in the Beyond-the-Audiogram repo.
const DIFFICULTY = 'Difficulty = trouble following conversation in noise at least half the time.'
const HIDDEN = 85

const levels = [
  { name: 'Normal', people: '3,921', percent: 29 },
  { name: 'Mild loss', people: '282', percent: 56 },
  { name: 'Moderate or worse', people: '76', percent: 91 },
]

const models = [
  { name: 'Hearing test only', auc: 0.62 },
  { name: '+ age and sex', auc: 0.61 },
  { name: '+ high-frequency hearing and tinnitus', auc: 0.66 },
]

const findings = [
  {
    tab: 'Hidden difficulty',
    headline: 'About 85% of people who struggle to hear in noise have a normal hearing test.',
    visual: (
      <div className="findings-people">
        <div className="findings-dots" aria-hidden="true">
          {Array.from({ length: 100 }, (_, i) => (
            <i key={i} className={i < HIDDEN ? 'is-hidden-difficulty' : undefined} style={{ animationDelay: `${300 + i * 14}ms` }} />
          ))}
        </div>
        <ul className="findings-legend">
          <li>85 have a normal test</li>
          <li>15 have measured hearing loss</li>
        </ul>
      </div>
    ),
    note: `Each dot is 1 in 100 adults with difficulty. ${DIFFICULTY}`,
  },
  {
    tab: 'Hearing level',
    headline: 'More hearing loss means more difficulty, but 29% with normal results report it too.',
    visual: (
      <ul className="findings-rows">
        {levels.map(({ name, people, percent }, i) => (
          <li key={name}>
            <span>
              {name} <small>n = {people}</small>
            </span>
            <span className="findings-track" aria-hidden="true">
              <i className="findings-bar" style={{ width: `${percent}%`, animationDelay: `${300 + i * 200}ms` }} />
            </span>
            <strong>{percent}%</strong>
          </li>
        ))}
      </ul>
    ),
    note: `Share reporting difficulty, by hearing test result. ${DIFFICULTY}`,
  },
  {
    tab: 'Prediction',
    headline: 'The hearing test alone predicts difficulty only a little better than a coin flip.',
    visual: (
      <ul className="findings-rows">
        {models.map(({ name, auc }, i) => (
          <li key={name}>
            <span>{name}</span>
            <span className="findings-track is-scale" aria-hidden="true">
              <i className="findings-point" style={{ left: `${(auc - 0.5) * 200}%`, animationDelay: `${300 + i * 200}ms` }} />
            </span>
            <strong>{auc.toFixed(2)}</strong>
          </li>
        ))}
        <li className="findings-scale">
          <span>0.5 coin flip</span>
          <span>1.0 perfect</span>
        </li>
      </ul>
    ),
    note: 'AUC of logistic regression models, scored with 5-fold cross-validation.',
  },
]

const FINDING_MS = 7000

/** Steps through the study's main results, one conclusion and chart at a time. */
export function FindingsDemo({ playing, onTakeOver }: { playing: boolean; onTakeOver: () => void }) {
  const [index, setIndex] = useState(0)
  const finding = findings[index]

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setIndex((current) => (current + 1) % findings.length), FINDING_MS)
    return () => clearInterval(timer)
  }, [playing])

  return (
    <div className="demo findings-demo">
      <div className="demo-bar" role="group" aria-label="Finding">
        {findings.map(({ tab }, i) => (
          <button
            key={tab}
            type="button"
            aria-pressed={i === index}
            onClick={() => {
              onTakeOver()
              setIndex(i)
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="findings-body" key={finding.tab}>
        <p className="findings-headline">{finding.headline}</p>
        {finding.visual}
      </div>
      <p className="demo-caption">
        {finding.note} Data: NHANES 2015–2016, US adults aged 20–69, survey-weighted.
      </p>
    </div>
  )
}
