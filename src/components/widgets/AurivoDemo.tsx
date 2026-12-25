import { useEffect, useRef } from 'react'

const COLUMNS = 72
const ROWS = 28
const SWEEP_MS = 5200
const HOLD_MS = 2600

// Deterministic, made-up audio: a few "syllables" with harmonics.
function loudness(x: number) {
  const syllables = [0.1, 0.27, 0.41, 0.6, 0.76, 0.9]
  return syllables.reduce((sum, centre, i) => sum + Math.exp(-(((x - centre) / 0.05) ** 2)) * (0.65 + 0.35 * Math.sin(i * 2.4 + 1)), 0.08)
}

const bars = Array.from({ length: COLUMNS }, (_, i) => {
  const jitter = 0.6 + 0.4 * Math.abs(Math.sin(i * 12.9898) * Math.cos(i * 4.1))
  return Math.min(1, loudness(i / COLUMNS) * jitter)
})

function drawSpectrogram(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  for (let x = 0; x < COLUMNS; x++) {
    for (let y = 0; y < ROWS; y++) {
      const frequency = 1 - y / ROWS
      const harmonic = 0.55 + 0.45 * Math.cos(frequency * 34 + Math.sin(x * 0.16) * 2.2)
      const energy = Math.min(1, loudness(x / COLUMNS) * harmonic * (1.15 - frequency * 0.85))
      ctx.fillStyle = `hsl(${268 - energy * 228} ${55 + energy * 35}% ${9 + energy * 56}%)`
      ctx.fillRect(x, y, 1, 1)
    }
  }
}

/** Sweeps a waveform into its spectrogram, with regions of model attention marked. Drag to explore. */
export function AurivoDemo({ playing, onTakeOver }: { playing: boolean; onTakeOver: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const slider = useRef<HTMLInputElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const progress = useRef(62)

  const show = (value: number) => {
    progress.current = value
    root.current?.style.setProperty('--reveal', `${value}%`)
    if (slider.current) slider.current.value = String(Math.round(value))
  }

  useEffect(() => {
    if (canvas.current) drawSpectrogram(canvas.current)
  }, [])

  useEffect(() => {
    if (!playing) return
    let frame = 0
    let start: number | undefined
    const offset = progress.current >= 100 ? 0 : (progress.current / 100) * SWEEP_MS
    const tick = (now: number) => {
      start ??= now
      const position = (now - start + offset) % (SWEEP_MS + HOLD_MS)
      show(Math.min(100, (position / SWEEP_MS) * 100))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing])

  return (
    <div className="demo aurivo-demo" ref={root}>
      <div className="demo-bar">
        <span>recording.wav</span>
        <span className="aurivo-legend">Regions that influenced the model</span>
      </div>
      <div className="aurivo-track">
        <div className="aurivo-wave" aria-hidden="true">
          {bars.map((height, i) => (
            <i key={i} style={{ height: `${Math.max(4, height * 88)}%` }} />
          ))}
        </div>
        <div className="aurivo-spectrogram" aria-hidden="true">
          <canvas ref={canvas} width={COLUMNS} height={ROWS} />
          <b style={{ left: '22%', top: '46%', width: '11%', height: '44%' }} />
          <b style={{ left: '55%', top: '30%', width: '11%', height: '38%' }} />
          <b style={{ left: '71%', top: '56%', width: '10%', height: '36%' }} />
        </div>
        <div className="aurivo-handle" aria-hidden="true" />
        <input
          ref={slider}
          type="range"
          min={0}
          max={100}
          defaultValue={62}
          aria-label="Reveal the spectrogram"
          onPointerDown={onTakeOver}
          onChange={(event) => {
            onTakeOver()
            show(Number(event.target.value))
          }}
        />
      </div>
      <p className="demo-caption">Drag across the clip. Illustration, not a real analysis.</p>
    </div>
  )
}
