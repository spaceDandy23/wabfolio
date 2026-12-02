import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, InstancedMesh, Object3D, PointLight } from 'three'
import type { MutableRefObject } from 'react'
import { Box, Cylinder, ResourceCleanup } from '../objects/Primitives'
import { geometry, materials } from '../objects/resources'
import { Books, Bookshelf, Chair, Desk, Plant } from '../objects/Furniture'
import { Camera, DeskLamp, Headphones, Keyboard, Monitor, StudioLight } from '../objects/Equipment'
import { Clapperboard, MoodBoard, Notebook, PictureFrame } from '../objects/Editorial'
import { assets } from '../../config/assets'
import { placement, performance, theme } from '../../config/environment'
import { safeUrl, type Project } from '../../data/projects'
import { ModelSlot } from '../objects/ModelSlot'
import { SurfaceDetails } from './SurfaceDetails'
import { Character } from '../objects/Character'

function Floor() {
  const mesh = useRef<InstancedMesh>(null)
  const transform = useMemo(() => new Object3D(), [])
  return <instancedMesh ref={mesh} args={[geometry.box, materials.lightWood, 416]} receiveShadow onUpdate={instance => {
    let index = 0
    const color = new Color()
    for (let row = 0; row < 26; row++) for (let col = 0; col < 16; col++) {
      const x = -9.5 + col * 2.1 + (row % 2) * 0.65
      const plankWidth = Math.max(0.05, Math.min(2.09, 2 * (x + 10.5), 2 * (22.5 - x)))
      transform.position.set(x, -0.075, -5.05 + row * 0.38)
      transform.scale.set(plankWidth, 0.12, 0.373)
      transform.updateMatrix()
      instance.setMatrixAt(index, transform.matrix)
      color.set(theme.lightWood).multiplyScalar(0.88 + ((col * 3 + row * 7) % 9) * 0.025)
      instance.setColorAt(index++, color)
    }
    instance.instanceMatrix.needsUpdate = true
  }} />
}

function Window({ x = -7.9 }: { x?: number }) {
  return <group position={[x, 3, -5.3]}>
    <Box material="light" scale={[3.2, 4.1, 0.06]} />
    <Box material="green" position={[0, -1.2, 0.05]} scale={[3.1, 1.5, 0.02]} />
    {[-1.65, 0, 1.65].map(dx => <Box key={dx} material="cream" position={[dx, 0, 0.12]} scale={[0.09, 4.25, 0.15]} />)}
    {[-2.08, -0.15, 2.08].map(y => <Box key={y} material="cream" position={[0, y, 0.13]} scale={[3.4, 0.09, 0.18]} />)}
    <Box material="cream" position={[0, -2.12, 0.21]} scale={[3.6, 0.11, 0.5]} />
    {[-1, 1].map(side => <group key={side} position={[side * 1.9, 0, 0.1]}>
      {[0, 1, 2, 3].map(i => <Cylinder key={i} material="wall" scale={[0.11, 4.5, 0.12]} position={[i * 0.14 * side, -0.15, 0]} />)}
    </group>)}
  </group>
}

function Architecture({ mobile }: { mobile: boolean }) {
  return <group>
    <Floor />
    <Box material="wall" position={[4, 3.2, -5.5]} scale={[29, 6.5, 0.18]} />
    <Box material="wall" position={[-10.4, 3.2, -1.2]} scale={[0.16, 6.5, 8.5]} />
    <Box material="cream" position={[4, 0.12, -5.34]} scale={[29, 0.24, 0.06]} />
    <Box material="darkWood" position={[4, 5.9, -5.25]} scale={[29, 0.14, 0.32]} />
    <Window />
    <Window x={14.5} />
    {[-2.4, 5.7, 11.5].map(x => <Box key={x} material="cream" position={[x, 2.9, -5.25]} scale={[0.16, 5.8, 0.35]} />)}
    {!mobile && [-5.2, 0.5, 8.3, 14].map(x => <group key={x} position={[x, 0, -1.5]}>
      <Cylinder material="metal" position={[0, 5.3, 0]} scale={[0.012, 1.5, 0.012]} />
      <mesh position={[0, 4.5, 0]} castShadow><sphereGeometry args={[0.46, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#c6ad89" roughness={0.55} side={2} /></mesh>
      <Cylinder material="light" position={[0, 4.5, 0]} scale={[0.4, 0.012, 0.4]} />
    </group>)}
    <Box rounded material="rose" position={[-4.8, 0.008, -0.3]} scale={[4.8, 0.025, 3.7]} />
    <Box rounded material="burgundy" position={[1.8, 0.009, -0.4]} scale={[5.4, 0.025, 4]} />
  </group>
}

function WritingArea() {
  return <group position={placement.writing}>
    <ModelSlot name="writingDesk"><Desk /></ModelSlot>
    <group position={[0.15, 0, 1.15]} rotation={[0, -0.18, 0]}><Chair /></group>
    <group position={[0.15, 0, 1.15]}><Character /></group>
    <group position={[-1.1, 1.58, -0.25]}><DeskLamp /></group>
    <group position={[0.2, 1.58, 0.1]} rotation={[0, -0.12, 0]}><Notebook /></group>
    <group position={[1.1, 1.6, -0.05]}><Books count={3} /></group>
    <Cylinder material="cream" position={[-0.55, 1.72, -0.2]} scale={[0.1, 0.28, 0.1]} />
    <group position={[0.4, 2.8, -3.35]}><MoodBoard /></group>
    <group position={[-3.4, 0, -1.2]}><Plant scale={1.7} /></group>
    <group position={[-3.2, 0, 1.1]} rotation={[0, 0.3, 0]}><Camera tripod /></group>
  </group>
}

function ProductionArea() {
  return <group position={placement.production}>
    <ModelSlot name="productionDesk"><Desk width={3.9} /></ModelSlot>
    <group position={[-0.78, 1.57, -0.3]} rotation={[0, 0.14, 0]}><Monitor timeline /></group>
    <group position={[0.78, 1.57, -0.3]} rotation={[0, -0.14, 0]}><Monitor /></group>
    <group position={[-0.15, 1.59, 0.38]}><Keyboard /></group>
    <Box rounded material="cream" position={[0.47, 1.59, 0.38]} scale={[0.12, 0.05, 0.21]} />
    <group position={[1.45, 1.63, 0.2]}><Headphones /></group>
    <group position={[-1.55, 1.56, 0.2]} rotation={[0, -0.3, 0]}><Camera /></group>
    <group position={[0, 0, 1.25]} rotation={[0, 0.18, 0]}><Chair /></group>
    <group position={[0, 0, 1.25]}><Character /></group>
    <group position={[2.6, 0, -2]}><StudioLight softbox /></group>
    <Box material="charcoal" position={[1.1, 0.5, 0]} scale={[0.4, 0.9, 0.65]} />
  </group>
}

function EquipmentArea() {
  return <group position={placement.equipment}>
    <group position={[0.35, 0, -3.8]}><Bookshelf /></group>
    <group position={[0.3, 2.74, -3.8]}><Clapperboard /></group>
    <group position={[1, 0, 1.4]} rotation={[0, -0.5, 0]}><Camera tripod /></group>
    <group position={[-0.8, 0, 0.2]} rotation={[0, -0.1, 0]}><StudioLight /></group>
    <Box rounded material="charcoal" position={[0, 0.22, -0.1]} scale={[1, 0.44, 0.62]} />
    <Box material="metal" position={[0, 0.46, -0.1]} scale={[0.27, 0.07, 0.1]} />
  </group>
}

function ScreeningGallery({ project, onProject }: { project?: Project; onProject: (project: Project) => void }) {
  return <group position={placement.gallery}>
    <group position={[0, 2.7, -2.68]}><PictureFrame width={3.5} height={2.05} src={safeUrl(project?.thumbnail) ?? assets.artwork.landscape} onClick={project ? () => onProject(project) : undefined} /></group>
    <group position={[-2.25, 2.5, -2.68]}><PictureFrame src={assets.artwork.typography} width={0.65} height={1.2} /></group>
    <group position={[2.25, 2.5, -2.68]}><PictureFrame src={assets.artwork.light} width={0.65} height={1.2} /></group>
    <group position={[-1.05, 4.65, -2.68]} rotation={[0, 0, -0.06]}><PictureFrame src={assets.artwork.light} width={0.82} height={0.82} /></group>
    <group position={[1.05, 4.65, -2.68]} rotation={[0, 0, 0.06]}><PictureFrame src={assets.artwork.typography} width={0.82} height={0.82} /></group>
    <Box rounded material="rose" position={[0, 0.6, 2.15]} scale={[2.65, 0.48, 0.9]} />
    <Box rounded material="rose" position={[0, 1.05, 2.5]} scale={[2.65, 0.7, 0.25]} />
    <group position={[0, 0, 1.92]}><Character /></group>
    {[-1.05, 1.05].map(x => <Box key={x} material="darkWood" position={[x, 0.22, 2.15]} scale={[0.08, 0.4, 0.65]} />)}
    <Cylinder material="wood" position={[0, 0.45, 0.65]} scale={[0.65, 0.1, 0.65]} />
    <Cylinder material="darkWood" position={[0, 0.23, 0.65]} scale={[0.11, 0.45, 0.11]} />
    <group position={[0, 0.56, 0.65]}><Books count={2} /></group>
    <group position={[2.7, 0, -0.6]}><Plant scale={1.4} /></group>
  </group>
}

function ClosingArea({ progress }: { progress: MutableRefObject<number> }) {
  return <group position={placement.closing}>
    <ModelSlot name="directorDesk"><Desk width={3.1} /></ModelSlot>
    <group position={[0, 0, 1.15]}><Chair director /></group>
    <group position={[0, 0, 1.15]}><Character /></group>
    <group position={[-1, 1.58, -0.3]}><DeskLamp /></group>
    <group position={[0, 1.57, 0.1]}><Notebook /></group>
    <group position={[0.9, 1.55, -0.1]}><Clapperboard progress={progress} /></group>
    <group position={[2.2, 0, -0.7]}><Plant scale={1.8} /></group>
  </group>
}

function Lighting({ progress, mobile }: { progress: MutableRefObject<number>; mobile: boolean }) {
  const warm = useRef<PointLight>(null)
  useFrame(() => { if (warm.current) warm.current.intensity = 18 + Math.sin(progress.current * Math.PI) * 5 })
  return <>
    <ambientLight intensity={0.8} color="#f5e9d5" />
    <hemisphereLight intensity={1.7} color="#fff5e4" groundColor="#a18b76" />
    <directionalLight position={[-5, 10, 5]} intensity={3.1} color="#ffdfaa" castShadow={!mobile} shadow-mapSize={[performance.shadowSize, performance.shadowSize]} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={12} shadow-camera-bottom={-12} shadow-normalBias={0.04} shadow-bias={-0.0002} />
    <directionalLight position={[10, 6, 8]} intensity={0.8} color="#d6d2e4" />
    <pointLight ref={warm} position={[-5, 3, -2]} color="#ffca85" intensity={18} distance={9} decay={2} />
    {!mobile && <pointLight position={[14, 3, -2]} color="#ffcf9b" intensity={22} distance={9} decay={2} />}
  </>
}

export function Environment({ progress, mobile, project, onProject }: { progress: MutableRefObject<number>; mobile: boolean; project?: Project; onProject: (project: Project) => void }) {
  return <>
    <color attach="background" args={[theme.cream]} />
    <fog attach="fog" args={[theme.cream, 23, 47]} />
    <Lighting progress={progress} mobile={mobile} />
    <Architecture mobile={mobile} />
    <WritingArea />
    <ProductionArea />
    <EquipmentArea />
    <ScreeningGallery project={project} onProject={onProject} />
    <ClosingArea progress={progress} />
    <SurfaceDetails />
    <ResourceCleanup />
  </>
}

