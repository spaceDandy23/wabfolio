import { useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, type MutableRefObject } from 'react'
import { Group, SRGBColorSpace } from 'three'
import { assets } from '../../config/assets'
import { Box, Cylinder } from './Primitives'

export function PictureFrame({ src = assets.artwork.light, width = 1, height = 1.3, onClick }: { src?: string; width?: number; height?: number; onClick?: () => void }) {
  const texture = useTexture(src, loaded => { if (!Array.isArray(loaded)) loaded.colorSpace = SRGBColorSpace })
  const image = texture.image as { width?: number; height?: number }
  const imageAspect = image.width && image.height ? image.width / image.height : width / height
  const imageHeight = Math.min(height * 0.88, width * 0.86 / imageAspect)
  const imageWidth = imageHeight * imageAspect
  return <group onClick={onClick ? event => { event.stopPropagation(); onClick() } : undefined}>
    <Box material="darkWood" scale={[width + 0.09, height + 0.09, 0.065]} />
    <Box material="cream" position={[0, 0, 0.038]} scale={[width, height, 0.015]} />
    <mesh position={[0, 0, 0.048]}><planeGeometry args={[imageWidth, imageHeight]} /><meshStandardMaterial map={texture} roughness={0.9} /></mesh>
  </group>
}

export function MoodBoard() {
  return <group>
    <Box material="wood" scale={[2.65, 1.7, 0.06]} />
    <Box material="wall" position={[0, 0, 0.035]} scale={[2.52, 1.57, 0.02]} />
    {[[-0.8, 0.25], [0, 0.1], [0.8, 0.3]].map(([x, y], i) => <group key={x} position={[x, y, 0.08]} rotation={[0, 0, (i - 1) * 0.08]}>
      <PictureFrame width={0.6} height={0.72} src={i === 1 ? assets.artwork.landscape : i === 2 ? assets.artwork.typography : assets.artwork.light} />
      <Box material="cream" position={[0, 0.4, 0.05]} scale={[0.25, 0.08, 0.02]} rotation={[0, 0, -0.1]} />
    </group>)}
    {[-0.8, 0.15, 0.85].map(x => <Box key={x} material="cream" position={[x, -0.53, 0.06]} scale={[0.62, 0.18, 0.01]} rotation={[0, 0, x * 0.04]} />)}
  </group>
}

export function Notebook() {
  return <group>
    <Box material="burgundy" scale={[0.6, 0.06, 0.78]} />
    <Box material="cream" position={[0.02, 0.04, 0]} scale={[0.56, 0.02, 0.73]} />
    {[0, 1, 2, 3, 4, 5].map(i => <Box key={i} material="wall" scale={[0.42, 0.003, 0.006]} position={[0.03, 0.052, -0.23 + i * 0.08]} />)}
    <Cylinder material="brass" position={[0.35, 0.06, 0.07]} rotation={[Math.PI / 2, 0, -0.15]} scale={[0.012, 0.48, 0.012]} />
  </group>
}

export function Clapperboard({ progress }: { progress?: MutableRefObject<number> }) {
  const hinge = useRef<Group>(null)
  useFrame(() => { if (progress && hinge.current) hinge.current.rotation.z = 0.08 + Math.max(0, 1 - Math.abs(progress.current - 0.87) / 0.1) * 0.32 })
  return <group rotation={[-0.15, -0.15, 0]}>
    <Box material="charcoal" position={[0, 0.2, 0]} scale={[0.72, 0.4, 0.045]} />
    {[0, 1, 2].map(i => <Box key={i} material="cream" position={[0, 0.12 + i * 0.09, 0.027]} scale={[0.59, 0.006, 0.004]} />)}
    <group ref={hinge} position={[-0.35, 0.44, 0]} rotation={[0, 0, 0.12]}>
      <Box castShadow={!progress} material="charcoal" position={[0.35, 0, 0]} scale={[0.74, 0.1, 0.06]} />
      {[0, 1, 2, 3].map(i => <Box castShadow={!progress} key={i} material="cream" position={[0.07 + i * 0.18, 0, 0.033]} rotation={[0, 0, -0.4]} scale={[0.075, 0.09, 0.005]} />)}
    </group>
  </group>
}
