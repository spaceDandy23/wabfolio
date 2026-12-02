import { Box, Cylinder, Rod } from './Primitives'
import { geometry, materials } from './resources'

export function Camera({ tripod = false }: { tripod?: boolean }) {
  return <group>
    {tripod && <group>
      <Cylinder position={[0, 0.85, 0]} scale={[0.035, 1.65, 0.035]} />
      {[0, 2.094, 4.189].map(a => <Rod key={a} from={[0, 1.1, 0]} to={[Math.cos(a) * 0.57, 0.04, Math.sin(a) * 0.57]} radius={0.028} />)}
      <Rod from={[0, 1.65, 0]} to={[0.1, 1.5, 0.5]} radius={0.02} />
    </group>}
    <group position={[0, tripod ? 1.78 : 0.17, 0]}>
      <Box rounded material="charcoal" scale={[0.52, 0.34, 0.24]} />
      <Box rounded material="metal" position={[0.17, 0, 0.05]} scale={[0.13, 0.37, 0.29]} />
      <Box material="metal" position={[-0.03, 0.19, 0]} scale={[0.19, 0.08, 0.18]} />
      <Cylinder position={[-0.04, 0, 0.24]} scale={[0.14, 0.33, 0.14]} rotation={[Math.PI / 2, 0, 0]} />
      <Cylinder material="glass" position={[-0.04, 0, 0.413]} scale={[0.116, 0.012, 0.116]} rotation={[Math.PI / 2, 0, 0]} />
      <Cylinder material="brass" position={[0.17, 0.2, 0]} scale={[0.045, 0.035, 0.045]} />
      <Box material="screen" position={[0, 0, -0.126]} scale={[0.29, 0.21, 0.012]} />
    </group>
  </group>
}

export function Monitor({ timeline = false }: { timeline?: boolean }) {
  return <group>
    <Box rounded material="metal" scale={[0.55, 0.045, 0.36]} position={[0, 0.025, 0]} />
    <Box material="metal" scale={[0.08, 0.38, 0.08]} position={[0, 0.2, -0.08]} />
    <Box rounded material="charcoal" scale={[1.4, 0.9, 0.08]} position={[0, 0.72, -0.08]} />
    <Box material="screen" scale={[1.31, 0.79, 0.01]} position={[0, 0.74, -0.033]} />
    {timeline ? <group position={[0, 0.74, -0.024]}>
      <Box material="rose" scale={[0.54, 0.34, 0.005]} position={[-0.29, 0.14, 0]} />
      <Box material="darkWood" scale={[0.54, 0.34, 0.005]} position={[0.3, 0.14, 0]} />
      {Array.from({ length: 4 }, (_, row) => <group key={row}>
        {Array.from({ length: 5 }, (_, col) => <Box key={col} material={row % 2 ? 'green' : 'lavender'} scale={[0.18 + (col % 2) * 0.04, 0.038, 0.005]} position={[-0.48 + col * 0.24 + (row % 2) * 0.02, -0.12 - row * 0.065, 0]} />)}
      </group>)}
      <Box material="cream" scale={[0.006, 0.28, 0.006]} position={[0.16, -0.2, 0.01]} />
    </group> : <group position={[0, 0.74, -0.024]}>
      <Box material="rose" scale={[0.95, 0.5, 0.005]} />
      <Cylinder material="cream" scale={[0.14, 0.005, 0.14]} rotation={[Math.PI / 2, 0, 0]} position={[0.22, 0.07, 0.008]} />
      <Box material="burgundy" scale={[0.95, 0.15, 0.01]} position={[0, -0.2, 0.012]} rotation={[0, 0, -0.1]} />
    </group>}
  </group>
}

export function Keyboard() {
  return <group>
    <Box rounded material="cream" scale={[0.85, 0.035, 0.3]} />
    {[0, 1, 2, 3].map(row => <Box key={row} material="wall" scale={[0.77, 0.012, 0.035]} position={[0, 0.024, -0.1 + row * 0.06]} />)}
  </group>
}

export function Headphones() {
  return <group rotation={[-Math.PI / 2, 0, 0]}>
    <mesh geometry={geometry.torus} material={materials.metal} scale={[0.25, 0.3, 0.2]} />
    {[-1, 1].map(side => <Box key={side} rounded material="charcoal" scale={[0.15, 0.25, 0.16]} position={[side * 0.22, -0.11, 0]} />)}
  </group>
}

export function StudioLight({ softbox = false }: { softbox?: boolean }) {
  return <group>
    <Cylinder position={[0, 1.35, 0]} scale={[0.025, 2.7, 0.025]} />
    {[0, 2.094, 4.189].map(a => <Rod key={a} from={[0, 0.5, 0]} to={[Math.cos(a) * 0.5, 0.03, Math.sin(a) * 0.5]} />)}
    {softbox ? <group position={[0, 2.65, 0]} rotation={[-0.18, -0.3, Math.PI / 8]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.6, 0.33, 0.35, 8]} /><meshStandardMaterial color="#302c2b" /></mesh>
      <mesh position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.57, 0.57, 0.015, 8]} /><meshStandardMaterial color="#fff0d9" emissive="#e5c697" emissiveIntensity={0.35} /></mesh>
    </group> : <group position={[0, 2.6, 0]} rotation={[0.2, -0.5, 0]}>
      <Cylinder position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.2, 0.35, 0.2]} />
      <Cylinder material="light" position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]} scale={[0.18, 0.01, 0.18]} />
      {[-1, 1].map(side => <Box key={side} material="charcoal" position={[side * 0.27, 0, 0.2]} rotation={[0, side * -0.35, 0]} scale={[0.2, 0.4, 0.02]} />)}
    </group>}
  </group>
}

export function DeskLamp() {
  return <group>
    <Cylinder material="brass" scale={[0.2, 0.04, 0.2]} />
    <Rod from={[0, 0.02, 0]} to={[0, 0.65, 0]} material="brass" radius={0.02} />
    <Rod from={[0, 0.65, 0]} to={[0.26, 0.8, 0]} material="brass" radius={0.02} />
    <mesh position={[0.3, 0.77, 0]} rotation={[0, 0, 0.25]} castShadow><coneGeometry args={[0.25, 0.25, 24, 1, true]} /><meshStandardMaterial color="#9e824e" metalness={0.6} roughness={0.4} side={2} /></mesh>
    <Cylinder material="light" position={[0.33, 0.65, 0]} scale={[0.19, 0.015, 0.19]} />
  </group>
}

