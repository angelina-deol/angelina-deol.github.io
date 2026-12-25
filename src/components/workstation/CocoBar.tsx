import { useEffect, useRef } from 'react'

type CocoBarProps = { onPet: () => void; onStandUp: () => void }

/** Floats above Coco while the camera is close to him. */
export function CocoBar({ onPet, onStandUp }: CocoBarProps) {
  const petButton = useRef<HTMLButtonElement>(null)

  useEffect(() => petButton.current?.focus({ preventScroll: true }), [])

  return (
    <div
      className="coco-bar"
      role="group"
      aria-label="Coco"
      onKeyDown={(event) => {
        if (event.key === 'Escape') onStandUp()
      }}
    >
      <p>Coco</p>
      <button type="button" className="pill" ref={petButton} onClick={onPet}>
        Pet him again
      </button>
      <button type="button" className="pill" onClick={onStandUp}>
        Stand up
      </button>
    </div>
  )
}
