import { useSyncExternalStore } from 'react'

// Keep in step with the first-paint script in index.html
const DAY_STARTS = 7
const NIGHT_STARTS = 19

function isNight() {
  const hour = new Date().getHours()
  return hour < DAY_STARTS || hour >= NIGHT_STARTS
}

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 60_000)
  return () => clearInterval(timer)
}

/** True from 7pm to 7am on the visitor's own clock, and updates if the page stays open. */
export function useLocalNight() {
  return useSyncExternalStore(subscribe, isNight)
}
