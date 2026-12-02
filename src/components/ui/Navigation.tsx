import { useEffect, useRef, useState } from 'react'
import { Aperture, Mail, Menu, X } from 'lucide-react'
import { scenes, type SectionId } from '../../config/scenes'
import type { ExperienceMode } from '../../utils/mode'

export function Navigation({ active, mode, onToggleMode, cinematicAvailable }: { active: SectionId; mode: ExperienceMode; onToggleMode: () => void; cinematicAvailable: boolean }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape' && open) { setOpen(false); trigger.current?.focus() } }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open])
  return <header className="site-header">
    <a className="wordmark" href="#home" aria-label="Khayla, home"><Aperture aria-hidden="true" size={25} strokeWidth={1.1} /><span>KHAYLA<span className="wordmark-period">.</span></span></a>
    <nav id="main-navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
      {scenes.map(scene => <a key={scene.id} href={`#${scene.id}`} aria-current={active === scene.id ? 'location' : undefined} onClick={() => setOpen(false)}>{scene.label}</a>)}
      <button className="mobile-mode" onClick={onToggleMode} disabled={!cinematicAvailable && mode === 'standard'}>{mode === 'cinematic' ? 'Switch to standard view' : 'Switch to cinematic view'}</button>
    </nav>
    <a className="header-contact" href="mailto:i.khaylajean@gmail.com">Let’s talk <Mail size={15} aria-hidden="true" /></a>
    <button ref={trigger} className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </header>
}
