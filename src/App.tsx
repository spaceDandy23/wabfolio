import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { performance, theme } from './config/environment'
import { Aperture, PanelTop, Video } from 'lucide-react'
import { Navigation } from './components/ui/Navigation'
import { PortfolioContent } from './components/ui/PortfolioContent'
import { ProjectModal } from './components/ui/ProjectModal'
import { StudioBoundary } from './components/ui/StudioBoundary'
import { SparkleField } from './components/ui/SparkleField'
import { useScrollJourney } from './hooks/useScrollJourney'
import { useExperienceMode } from './hooks/useExperienceMode'
import { projects, visibleProjects, type Project } from './data/projects'
import { scenes } from './config/scenes'

const Experience = lazy(() => import('./components/experience/Experience'))

export default function App() {
  const { progress, active } = useScrollJourney()
  const { mode, toggle, fail, failure, mobile, cinematicAvailable, reducedMotion } = useExperienceMode()
  const [ready, setReady] = useState(false)
  const [selected, setSelected] = useState<Project | null>(null)
  const [published, setPublished] = useState(() => visibleProjects(projects))
  const onReady = useCallback(() => setReady(true), [])
  const close = useCallback(() => setSelected(null), [])
  const currentScene = scenes.find(scene => scene.id === active) ?? scenes[0]

  useEffect(() => {
    if (import.meta.env.DEV && new URLSearchParams(window.location.search).get('preview') === '1') {
      let alive = true
      import('./data/demoProjects').then(({ demoProjects }) => { if (alive) setPublished(visibleProjects([...projects, ...demoProjects], true)) })
      return () => { alive = false }
    }
  }, [])
  useEffect(() => {
    if (mode !== 'cinematic' || ready) return
    const timeout = window.setTimeout(fail, performance.initializationTimeout)
    return () => window.clearTimeout(timeout)
  }, [mode, ready, fail])

  return <div className={`portfolio ${mode}`} data-mode={mode} data-section={active}>
    <style>{`:root{--color-paper:${theme.cream};--color-ink:${theme.charcoal};--color-wine:${theme.burgundy};--color-sparkle:${theme.sparkle}}`}</style>
    <a className="skip-link" href="#main">Skip to portfolio content</a>
    <Navigation active={active} mode={mode} onToggleMode={toggle} cinematicAvailable={cinematicAvailable} />
    {mode === 'cinematic' ? <div className="studio-shell" data-ready={ready}>
      <StudioBoundary onFailure={fail}><Suspense fallback={null}><Experience progress={progress} mobile={mobile} project={published[0]} onProject={setSelected} onReady={onReady} onFailure={fail} /></Suspense></StudioBoundary>
      {!ready && <div className="loading-screen" role="status"><Aperture size={28} strokeWidth={1} /><span>KHAYLA</span><p>Opening the studio…</p></div>}
      <div className="studio-vignette" />
    </div> : <div className="standard-art" aria-hidden="true"><div className="art-arch"><img src="/art/light-study.svg" alt="" /></div><span className="art-caption">A DIFFERENT PERSPECTIVE</span></div>}
    <div className="paper-grain" aria-hidden="true" />
    <SparkleField />
    <PortfolioContent projects={published} onProject={setSelected} />
    <aside className="journey-bar" aria-label="Experience controls">
      <div className="chapter-indicator"><span className="live-dot" /><span>{currentScene.title}</span><div className="progress-track"><span /></div><span className="progress-label" data-progress-label>00%</span></div>
      <button className="mode-toggle" onClick={toggle} disabled={!cinematicAvailable && mode === 'standard'} aria-label={mode === 'cinematic' ? 'Switch to standard view' : 'Switch to cinematic view'} aria-pressed={mode === 'cinematic'} title={reducedMotion ? 'Standard view respects your reduced-motion preference' : failure ? 'Standard view is active because 3D is unavailable' : undefined}>
        {mode === 'cinematic' ? <Video size={15} strokeWidth={1.5} /> : <PanelTop size={15} strokeWidth={1.5} />}<span>{mode === 'cinematic' ? 'Cinematic view' : 'Standard view'}</span><span className="toggle-track"><span /></span>
      </button>
    </aside>
    {failure && <p className="fallback-notice" role="status">The studio is taking a break. Your complete portfolio is available in standard view.</p>}
    {selected && <ProjectModal project={selected} onClose={close} />}
  </div>
}
