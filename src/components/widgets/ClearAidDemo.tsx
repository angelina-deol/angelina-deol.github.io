import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// A made-up restaurant session. The graph and the synopsis are both worked out from
// these numbers, the way ClearAid does it: one level and one band split per second.
const SECONDS = 30
const WIDTH = 600
const HEIGHT = 160
const FLOOR_DB = -90

// ClearAid's own octave bands and colours, lowest at the bottom.
const bands = [
  { name: '125 Hz', color: '#123f3c', noise: 0.2, speech: 0.06 },
  { name: '250 Hz', color: '#1d6660', noise: 0.24, speech: 0.17 },
  { name: '500 Hz', color: '#2f8c80', noise: 0.22, speech: 0.33 },
  { name: '1 kHz', color: '#6aa88a', noise: 0.15, speech: 0.22 },
  { name: '2 kHz', color: '#b3b56e', noise: 0.1, speech: 0.13 },
  { name: '4 kHz', color: '#e0a743', noise: 0.06, speech: 0.06 },
  { name: '8 kHz', color: '#f5d08a', noise: 0.03, speech: 0.03 },
]

/** How much of each second is conversation, from 0 to 1. */
const talk = [0, 0.1, 0.7, 1, 0.8, 0.9, 0.3, 0, 0.1, 0.8, 1, 0.9, 0.6, 0.9, 0.4, 0, 0, 0.5, 0.9, 1, 0.7, 0.2, 0.6, 1, 0.9, 0.8, 0.3, 0.1, 0, 0]

const seconds = talk.map((speech, i) => ({
  level: -47 + speech * 21 + Math.sin(i * 1.9) * 2.5,
  shares: bands.map((band, b) => {
    const share = band.noise + (band.speech - band.noise) * speech
    return share * (1 + 0.18 * Math.sin(i * 0.8 + b * 1.7))
  }),
}))

const wave = Array.from({ length: 120 }, (_, i) => {
  const jitter = 0.45 + 0.55 * Math.abs(Math.sin(i * 12.9898) * Math.cos(i * 4.1))
  return 0.08 + 0.8 * talk[Math.floor((i / 120) * SECONDS)] * jitter
})

/** Top edge of each layer, stacked up from the baseline. */
const edges = [0, ...bands.map((_, b) => b + 1)].map((count) =>
  seconds.map(({ level, shares }, i) => {
    const total = shares.reduce((sum, share) => sum + share, 0)
    const below = shares.slice(0, count).reduce((sum, share) => sum + share, 0)
    return { x: (i / (SECONDS - 1)) * WIDTH, y: HEIGHT * (1 - (below / total) * (1 - level / FLOOR_DB)) }
  }),
)

function curve(points: { x: number; y: number }[]) {
  return points
    .slice(1)
    .map(({ x, y }, i) => {
      const middle = (points[i].x + x) / 2
      return `C${middle.toFixed(1)} ${points[i].y.toFixed(1)} ${middle.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join('')
}

const layers = bands.map((_, b) => {
  const top = edges[b + 1]
  const bottom = edges[b].toReversed()
  return `M${top[0].x} ${top[0].y}${curve(top)}L${bottom[0].x} ${bottom[0].y}${curve(bottom)}Z`
})

const energy = seconds.map(({ level }) => 10 ** (level / 10))
const totalEnergy = energy.reduce((sum, value) => sum + value, 0)
const bandEnergy = bands.map((_, b) =>
  seconds.reduce((sum, { shares }, i) => sum + (shares[b] / shares.reduce((a, c) => a + c, 0)) * energy[i], 0),
)
const strongest = bandEnergy.indexOf(Math.max(...bandEnergy))
const quietest = seconds.map(({ level }) => level).toSorted((a, b) => a - b)
const speechPercent = Math.round((talk.filter((speech) => speech >= 0.5).length / SECONDS) * 100)
const db = (value: number) => `−${Math.abs(Math.round(value))} dBFS`

const synopsis = [
  { name: 'Average level', value: db(10 * Math.log10(totalEnergy / SECONDS)) },
  { name: 'Background', value: db(quietest[Math.floor(SECONDS * 0.1)]) },
  { name: 'Strongest band', value: bands[strongest].name },
  { name: 'Level variation', value: `${Math.round(quietest[Math.floor(SECONDS * 0.9)] - quietest[Math.floor(SECONDS * 0.1)])} dB` },
]

const steps = ['Record', 'Frequency graph', 'Synopsis']
const RECORD = 0
const GRAPH = 1
const SYNOPSIS = 2
const RECORD_MS = 4500
const GRAPH_MS = 4500
const SYNOPSIS_MS = 6500

const clock = (progress: number) => `0:${String(Math.round(progress * SECONDS)).padStart(2, '0')}`

/** Records a short session, turns it into ClearAid's frequency graph, then sums it up. */
export function ClearAidDemo({ playing, onTakeOver }: { playing: boolean; onTakeOver: () => void }) {
  const reducedMotion = useReducedMotion()
  const [step, setStep] = useState(reducedMotion ? SYNOPSIS : RECORD)
  // Choosing "Record" replays the recording once, even though autoplay has stopped.
  const [replaying, setReplaying] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const time = useRef<HTMLTimeElement>(null)
  const progress = useRef(0)
  const recording = step === RECORD && !reducedMotion && (playing || replaying)

  const show = (value: number) => {
    progress.current = value
    root.current?.style.setProperty('--recorded', `${value * 100}%`)
    if (time.current) time.current.textContent = clock(value)
  }

  useEffect(() => {
    if (step === RECORD) show(reducedMotion ? 1 : progress.current)
  }, [step, reducedMotion])

  useEffect(() => {
    if (!recording) return
    let frame = 0
    const start = performance.now() - progress.current * RECORD_MS
    const tick = (now: number) => {
      const value = Math.min(1, Math.max(0, (now - start) / RECORD_MS))
      show(value)
      // Once autoplay is back on, the pause button is in charge again.
      if (playing) setReplaying(false)
      if (value < 1) {
        frame = requestAnimationFrame(tick)
        return
      }
      setReplaying(false)
      if (playing) setStep(GRAPH)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [recording, playing])

  useEffect(() => {
    if (!playing || step === RECORD) return
    const timer = setTimeout(
      () => {
        if (step === SYNOPSIS) show(0)
        setStep(step === GRAPH ? SYNOPSIS : RECORD)
      },
      step === GRAPH ? GRAPH_MS : SYNOPSIS_MS,
    )
    return () => clearTimeout(timer)
  }, [playing, step])

  const choose = (next: number) => {
    onTakeOver()
    setStep(next)
    setReplaying(next === RECORD)
    if (next === RECORD) show(0)
  }

  return (
    <div className="demo clearaid-demo" ref={root}>
      <div className="demo-bar" role="group" aria-label="ClearAid step">
        {steps.map((name, i) => (
          <button key={name} type="button" aria-pressed={i === step} onClick={() => choose(i)}>
            {name}
          </button>
        ))}
      </div>
      <div className={step === RECORD ? 'clearaid-plot' : 'clearaid-plot is-graph'} aria-hidden="true">
        <div className="clearaid-wave">
          {wave.map((height, i) => (
            <i key={i} style={{ height: `${height * 100}%` }} />
          ))}
        </div>
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
          {layers.map((d, b) => (
            <path key={bands[b].name} d={d} fill={bands[b].color} style={{ transitionDelay: `${b * 90}ms` }} />
          ))}
        </svg>
      </div>
      <div className="clearaid-detail" key={step}>
        {step === RECORD && (
          <p className="clearaid-status">
            <i className={recording ? 'is-live' : undefined} aria-hidden="true" />
            Restaurant
            <time ref={time}>0:00</time>
          </p>
        )}
        {step === GRAPH && (
          <>
            <p>Height is loudness. Each layer is a frequency band, lowest at the bottom.</p>
            <ul className="clearaid-legend">
              {bands.map(({ name, color }) => (
                <li key={name}>
                  <i style={{ background: color }} aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </>
        )}
        {step === SYNOPSIS && (
          <>
            <p>
              <strong>
                {SECONDS} seconds in a restaurant, with speech-like sound {speechPercent}% of the time.
              </strong>
            </p>
            <dl className="clearaid-synopsis">
              {synopsis.map(({ name, value }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
      <p className="demo-caption">Example session, not a real recording. ClearAid processes audio on the device and never stores it.</p>
    </div>
  )
}
