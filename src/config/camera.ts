import { CatmullRomCurve3, Vector3 } from 'three'
import { clamp } from '../utils/scroll'

// The camera stays in the clear aisle (z > 4). Furniture occupies z <= 3.
export const cameraKeyframes = [
  { progress: 0, position: [12, 8, 16], target: [0.2, 1.4, -0.8] },
  { progress: 0.15, position: [-1.8, 4.5, 9], target: [-4.6, 1.9, -1.8] },
  { progress: 0.3, position: [0.4, 4.8, 9.2], target: [0.4, 1.9, -2.1] },
  { progress: 0.5, position: [10.7, 4.8, 9.5], target: [8.6, 1.8, -1.8] },
  { progress: 0.65, position: [17.8, 4.8, 10], target: [15, 2.2, -2.1] },
  { progress: 0.85, position: [19.2, 5.5, 10.5], target: [16, 2.1, -1.5] },
  { progress: 1, position: [18.5, 5.2, 9.5], target: [16, 2, -1.5] },
]
const positions = new CatmullRomCurve3(cameraKeyframes.map(k => new Vector3(...k.position)), false, 'centripetal')
const targets = new CatmullRomCurve3(cameraKeyframes.map(k => new Vector3(...k.target)), false, 'centripetal')

export function curveParameter(progress: number) {
  const p = clamp(progress)
  let i = 0
  while (i < cameraKeyframes.length - 2 && p >= cameraKeyframes[i + 1].progress) i++
  const local = (p - cameraKeyframes[i].progress) / (cameraKeyframes[i + 1].progress - cameraKeyframes[i].progress)
  const eased = local * local * (3 - 2 * local)
  return (i + eased) / (cameraKeyframes.length - 1)
}

export function sampleCamera(progress: number, mobile = false, position = new Vector3(), target = new Vector3()) {
  const t = curveParameter(progress)
  positions.getPoint(t, position)
  targets.getPoint(t, target)
  if (mobile) { position.z += 4; position.y += 1.8 }
  return { position, target }
}

export const animation = { damping: 5.5, parallax: 0.22 }
