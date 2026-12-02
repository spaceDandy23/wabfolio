import { Box, Cylinder, Rod, Sphere } from './Primitives'
import type { MaterialName } from './resources'

export function Desk({ width = 3.3 }: { width?: number }) {
  return <group>
    <Box rounded material="lightWood" position={[0, 1.48, 0]} scale={[width, 0.15, 1.4]} />
    {[-1, 1].map(side => <group key={side} position={[side * (width / 2 - 0.28), 0, 0]}>
      <Box material="darkWood" position={[0, 0.72, -0.43]} scale={[0.12, 1.42, 0.12]} />
      <Box material="darkWood" position={[0, 0.72, 0.43]} scale={[0.12, 1.42, 0.12]} />
      <Box material="darkWood" position={[0, 0.3, 0]} scale={[0.1, 0.1, 1]} />
    </group>)}
    <Box material="wood" position={[0, 1.23, -0.25]} scale={[width - 0.35, 0.35, 0.7]} />
    <Box material="brass" position={[0, 1.25, 0.112]} scale={[0.5, 0.025, 0.035]} />
  </group>
}

export function Chair({ director = false }: { director?: boolean }) {
  const fabric = director ? 'cream' : 'rose'
  return <group>
    <Box rounded material={fabric} scale={[0.85, 0.16, 0.8]} position={[0, 0.85, 0]} />
    <Box rounded material={fabric} scale={[0.86, 0.8, 0.12]} position={[0, 1.3, 0.32]} rotation={[-0.12, 0, 0]} />
    {[-1, 1].map(side => <group key={side}>
      <Rod from={[side * 0.36, 0, -0.3]} to={[side * 0.34, 1.2, 0.26]} material="darkWood" radius={0.035} />
      <Rod from={[side * 0.36, 0, 0.3]} to={[side * 0.34, 1.2, -0.25]} material="darkWood" radius={0.035} />
      <Box rounded material="darkWood" scale={[0.09, 0.07, 0.9]} position={[side * 0.48, 1.2, 0]} />
    </group>)}
  </group>
}

export function Books({ count = 5 }: { count?: number }) {
  const colors: MaterialName[] = ['burgundy', 'cream', 'darkWood', 'lavender', 'rose']
  return <group>{Array.from({ length: count }, (_, i) => <group key={i} position={[0, i * 0.105, 0]} rotation={[0, i * 0.12 - 0.2, 0]}>
    <Box material={colors[i % colors.length]} scale={[0.6 - (i % 2) * 0.06, 0.1, 0.42]} />
    <Box material="cream" scale={[0.53 - (i % 2) * 0.06, 0.065, 0.425]} position={[0.015, 0, 0]} />
  </group>)}</group>
}

export function Bookshelf() {
  return <group>
    {[-0.9, 0.9].map(x => <Box key={x} material="darkWood" position={[x, 1.35, 0]} scale={[0.07, 2.7, 0.6]} />)}
    {[0.18, 1.0, 1.82, 2.65].map((y, i) => <group key={y}>
      <Box material="wood" position={[0, y, 0]} scale={[1.9, 0.09, 0.65]} />
      {i < 3 && <group position={[-0.4 + (i % 2) * 0.4, y + 0.1, 0]}><Books count={3 + i} /></group>}
    </group>)}
  </group>
}

export function Plant({ scale = 1 }: { scale?: number }) {
  return <group scale={scale}>
    <Cylinder material="cream" position={[0, 0.3, 0]} scale={[0.29, 0.6, 0.29]} />
    <Cylinder material="darkWood" position={[0, 0.61, 0]} scale={[0.26, 0.018, 0.26]} />
    {Array.from({ length: 7 }, (_, i) => {
      const angle = i * 2.4, x = Math.sin(angle) * 0.34, z = Math.cos(angle) * 0.34, y = 1 + (i % 3) * 0.23
      return <group key={i}>
        <Rod material="green" from={[0, 0.6, 0]} to={[x, y, z]} radius={0.012} />
        <Sphere position={[x, y, z]} rotation={[0.5, angle, -0.6]} scale={[0.1, 0.31, 0.17]} />
      </group>
    })}
  </group>
}

