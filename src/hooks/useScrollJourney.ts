import { useEffect, useRef, useState } from 'react'
import { headerOffset, scenes, type SectionId } from '../config/scenes'
import { activeSection, mapScrollToJourney, sectionScrollTop } from '../utils/scroll'

export function useScrollJourney() {
  const progress = useRef(0)
  const [active, setActive] = useState<SectionId>('home')
  useEffect(() => {
    let frame = 0
    let anchors: number[] = []
    let lastActive: SectionId = 'home'
    const update = () => {
      frame = 0
      progress.current = mapScrollToJourney(window.scrollY, anchors)
      document.documentElement.style.setProperty('--journey', String(progress.current))
      const label = document.querySelector('[data-progress-label]')
      if (label) label.textContent = `${String(Math.round(progress.current * 100)).padStart(2, '0')}%`
      const section = activeSection(progress.current).id
      if (section !== lastActive) { lastActive = section; setActive(section) }
    }
    const measure = () => {
      anchors = scenes.map(scene => {
        const element = document.getElementById(scene.id)
        return element ? sectionScrollTop(element.getBoundingClientRect().top + window.scrollY, headerOffset) : 0
      })
      anchors.push(Math.max(anchors[5] + 1, document.documentElement.scrollHeight - window.innerHeight))
      update()
    }
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(measure)
    observer.observe(document.getElementById('main') ?? document.body)
    measure()
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('scroll', scroll); window.removeEventListener('resize', measure) }
  }, [])
  return { progress, active }
}
