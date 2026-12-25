import { useEffect, useRef, useState } from 'react'

/** Tracks whether an element is on screen. With `once`, stays true after the first sighting. */
export function useInView<T extends Element>({ once = false, threshold = 0 } = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) observer.disconnect()
      },
      { threshold },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [once, threshold])

  return [ref, inView] as const
}
