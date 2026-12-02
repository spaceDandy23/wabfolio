import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { chooseMode, supportsWebGL, type ExperienceMode } from '../utils/mode'

const reducedQuery = '(prefers-reduced-motion: reduce)'
const subscribeMotion = (callback: () => void) => {
  const query = window.matchMedia(reducedQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}
const getReduced = () => window.matchMedia(reducedQuery).matches
const subscribeSize = (callback: () => void) => {
  const query = window.matchMedia('(max-width: 760px)')
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

export function useExperienceMode() {
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReduced, () => true)
  const mobile = useSyncExternalStore(subscribeSize, () => window.matchMedia('(max-width: 760px)').matches, () => false)
  const [available, setAvailable] = useState(false)
  const [preferred, setPreferred] = useState<ExperienceMode>('standard')
  const [failure, setFailure] = useState(false)
  useEffect(() => {
    const webgl = supportsWebGL()
    // Browser capabilities must be probed after hydration; SSR cannot access WebGL.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAvailable(webgl)
    let saved = null
    try { saved = localStorage.getItem('khayla-experience') } catch { /* Storage is optional. */ }
    setPreferred(chooseMode(saved, window.matchMedia(reducedQuery).matches, webgl))
  }, [])
  const mode = chooseMode(preferred, reducedMotion, available && !failure)
  const toggle = useCallback(() => {
    const next = mode === 'cinematic' ? 'standard' : 'cinematic'
    setPreferred(next)
    try { localStorage.setItem('khayla-experience', next) } catch { /* Storage is optional. */ }
  }, [mode])
  const fail = useCallback(() => setFailure(true), [])
  return { mode, toggle, fail, failure, mobile, cinematicAvailable: available && !failure && !reducedMotion, reducedMotion }
}
