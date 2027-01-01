import { useEffect, useState } from 'react'
import { NOEL_STORAGE_KEY } from './noelInitScript'
import { requestTiltAccess } from './tilt'

// `data-noel` on <html> drives the CSS (see globals.css):
//   unset  the default: theme on, no motion if the system asks for reduced motion
//   on     turned on by the visitor: motion always runs
//   off    turned off by the visitor
type Choice = 'on' | 'off' | null

const readChoice = (): Choice => {
  try {
    const saved = localStorage.getItem(NOEL_STORAGE_KEY)
    return saved === 'on' || saved === 'off' ? saved : null
  } catch {
    return null
  }
}

export function useNoel() {
  const [choice, setChoice] = useState<Choice>(null)
  const [hasMotion, setHasMotion] = useState(false)

  const apply = (next: Choice) => {
    if (next) document.documentElement.dataset.noel = next
    setChoice(next)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setHasMotion(next === 'on' || (next === null && !reduceMotion))
  }

  useEffect(() => apply(readChoice()), [])

  // With reduced motion the theme starts out still, so the first click starts the snow
  const toggleNoel = () => {
    const next = hasMotion ? 'off' : 'on'
    apply(next)
    if (next === 'on') requestTiltAccess()
    try {
      localStorage.setItem(NOEL_STORAGE_KEY, next)
    } catch {
      // Storage unavailable (private mode): the choice just won't persist
    }
  }

  return { isNoel: choice !== 'off', hasMotion, toggleNoel }
}
