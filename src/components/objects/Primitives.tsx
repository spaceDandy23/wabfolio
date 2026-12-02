import { useEffect, useMemo } from 'react'
import { Vector3 } from 'three'
import type { ThreeElements } from '@react-three/fiber'
import { geometry, materials, type MaterialName } from './resources'

type PrimitiveProps = Omit<ThreeElements['mesh'], 'material'> & { material?: MaterialName; rounded?: boolean }
export function Box({ material = 'cream', rounded = false, ...props }: PrimitiveProps) {
  return <mesh geometry={rounded ? geometry.rounded : geometry.box} material={materials[material]} castShadow receiveShadow {...props} />
}
export function Cylinder({ material = 'metal', ...props }: PrimitiveProps) {
  return <mesh geometry={geometry.cylinder} material={materials[material]} castShadow receiveShadow {...props} />
}
export function Sphere({ material = 'green', ...props }: PrimitiveProps) {
  return <mesh geometry={geometry.sphere} material={materials[material]} castShadow {...props} />
}
export function Rod({ from, to, radius = 0.025, material = 'metal' }: { from: [number, number, number]; to: [number, number, number]; radius?: number; material?: MaterialName }) {
  const transform = useMemo(() => {
    const a = new Vector3(...from), b = new Vector3(...to)
    const direction = b.clone().sub(a)
    return { center: a.add(b).multiplyScalar(0.5), length: direction.length(), direction: direction.normalize() }
  }, [from, to])
  return <Cylinder material={material} position={transform.center} scale={[radius, transform.length, radius]} onUpdate={mesh => mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), transform.direction)} />
}
export function ResourceCleanup() {
  useEffect(() => () => {
    Object.values(geometry).forEach(g => g.dispose())
    Object.values(materials).forEach(m => m.dispose())
  }, [])
  return null
}

