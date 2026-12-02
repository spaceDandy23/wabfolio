import { Suspense, useEffect, useRef, useState } from 'react'
import type { ComponentRef, MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, OrbitControls, PerformanceMonitor } from '@react-three/drei'
import { SRGBColorSpace, ACESFilmicToneMapping } from 'three'
import { CameraRig } from './CameraRig'
import { Environment } from './Environment'
import { performance } from '../../config/environment'
import type { Project } from '../../data/projects'

function Lifecycle({ onReady, onFailure, debug }: { onReady: () => void; onFailure: () => void; debug: boolean }) {
  const { gl, invalidate, setFrameloop } = useThree()
  const ready = useRef(false)
  useFrame(() => { if (!ready.current) { ready.current = true; onReady() } })
  useEffect(() => {
    invalidate()
    const lost = (event: Event) => { event.preventDefault(); onFailure() }
    const wake = () => invalidate()
    const visibility = () => { setFrameloop(document.hidden ? 'never' : debug ? 'always' : 'demand'); invalidate() }
    gl.domElement.addEventListener('webglcontextlost', lost)
    document.addEventListener('visibilitychange', visibility)
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('pointermove', wake, { passive: true })
    return () => {
      gl.domElement.removeEventListener('webglcontextlost', lost)
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('pointermove', wake)
    }
  }, [gl, invalidate, onFailure, setFrameloop, debug])
  return null
}

function DebugCamera() {
  const { camera } = useThree()
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  useEffect(() => {
    const report = (event: KeyboardEvent) => {
      if (event.key === 'p') {
        console.info('Camera position', camera.position.toArray().map(n => +n.toFixed(3)))
        console.info('Use OrbitControls target shown in the debug overlay to update src/config/camera.ts.')
      }
    }
    window.addEventListener('keydown', report)
    return () => window.removeEventListener('keydown', report)
  }, [camera])
  return <OrbitControls ref={controls} makeDefault target={[0, 1.4, -0.8]} onEnd={() => {
    if (controls.current) console.info('Camera target', controls.current.target.toArray())
  }} />
}

export default function Experience({ progress, mobile, project, onProject, onReady, onFailure }: {
  progress: MutableRefObject<number>; mobile: boolean; project?: Project; onProject: (project: Project) => void; onReady: () => void; onFailure: () => void
}) {
  const [quality, setQuality] = useState(performance.desktopDpr[1])
  const debug = import.meta.env.DEV && new URLSearchParams(window.location.search).has('camera')
  return <>
    <Canvas className="studio-canvas" role="img" aria-label="An interactive creative studio with writing desks, cameras, an editing suite and a screening gallery" frameloop={debug ? 'always' : 'demand'} shadows={mobile || quality === 1 ? false : 'soft'} dpr={mobile ? performance.mobileDpr : [1, quality]} camera={{ position: [12, 8, 16], fov: mobile ? 48 : 42, near: 0.1, far: 80 }} gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }} onCreated={({ gl }) => { gl.outputColorSpace = SRGBColorSpace; gl.toneMapping = ACESFilmicToneMapping; gl.toneMappingExposure = 1.05; gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true }}>
      <Suspense fallback={null}>
        <Environment progress={progress} mobile={mobile} project={project} onProject={onProject} />
        <CameraRig progress={progress} mobile={mobile} debug={debug} />
        <Lifecycle onReady={onReady} onFailure={onFailure} debug={debug} />
        <AdaptiveDpr pixelated />
        <PerformanceMonitor iterations={3} flipflops={2} onDecline={() => setQuality(1)} onFallback={() => setQuality(1)} onIncline={() => setQuality(performance.desktopDpr[1])} />
        {debug && <DebugCamera />}
      </Suspense>
    </Canvas>
    {debug && <div className="camera-debug">Camera workshop · drag to orbit · P to log position · target logs on release</div>}
  </>
}
