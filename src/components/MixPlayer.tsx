import { useEffect, useRef, useState } from 'react'

const SOURCE = '/audio/dj-andie-mix.mp3'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '--:--'
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

type MixPlayerProps = {
  playing: boolean
  onPlayingChange: (playing: boolean) => void
  onClose: () => void
}

/** Compact player for the DJ mix. Mounted only while open, and never plays by itself. */
export function MixPlayer({ playing, onPlayingChange, onClose }: MixPlayerProps) {
  const audio = useRef<HTMLAudioElement>(null)
  const playButton = useRef<HTMLButtonElement>(null)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(NaN)
  const [volume, setVolume] = useState(0.8)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    playButton.current?.focus()
  }, [])

  useEffect(() => {
    if (audio.current) audio.current.volume = volume
  }, [volume])

  const toggle = () => {
    if (!audio.current) return
    if (audio.current.paused) audio.current.play().catch(() => onPlayingChange(false))
    else audio.current.pause()
  }

  return (
    <section
      className="mix-player"
      aria-label="DJ Andie mix player"
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose()
      }}
    >
      <audio
        ref={audio}
        src={SOURCE}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onPlay={() => onPlayingChange(true)}
        onPause={() => onPlayingChange(false)}
        onEnded={() => onPlayingChange(false)}
        onError={() => {
          setFailed(true)
          onPlayingChange(false)
        }}
      />
      <div className="mix-header">
        <p>DJ Andie’s latest mix</p>
        <button type="button" className="icon-button" aria-label="Close player" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      {failed ? (
        <p className="meta">The mix isn’t available right now. Please check back soon.</p>
      ) : (
        <div className="mix-controls">
          <button
            type="button"
            ref={playButton}
            className="icon-button mix-play"
            aria-label={playing ? 'Pause' : 'Play'}
            onClick={toggle}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {playing ? <path d="M8 5v14M16 5v14" /> : <path className="solid" d="M8 5l11 7-11 7z" />}
            </svg>
          </button>
          <span className="mix-time">{formatTime(time)}</span>
          <input
            type="range"
            aria-label="Seek"
            aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
            min={0}
            max={Number.isFinite(duration) ? duration : 0}
            step={1}
            value={time}
            onChange={(event) => {
              const next = Number(event.target.value)
              setTime(next)
              if (audio.current) audio.current.currentTime = next
            }}
          />
          <span className="mix-time">{formatTime(duration)}</span>
          <input
            type="range"
            className="mix-volume"
            aria-label="Volume"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
          />
        </div>
      )}
    </section>
  )
}
