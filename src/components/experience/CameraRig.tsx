import { useRef } from 'react'
import type { MutableRefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, Vector3 } from 'three'
import { animation, sampleCamera } from '../../config/camera'

export function CameraRig({ progress, mobile, debug }: { progress: MutableRefObject<number>; mobile: boolean; debug: boolean }) {
  const { camera, invalidate } = useThree()
  const damped = useRef(progress.current)
  const vectorRef = useRef({ position: new Vector3(), target: new Vector3(), look: new Vector3() })
  useFrame((state, delta) => {
    if (debug) return
    const vectors = vectorRef.current
    damped.current = MathUtils.damp(damped.current, progress.current, animation.damping, Math.min(delta, 0.05))
    sampleCamera(damped.current, mobile, vectors.position, vectors.target)
    vectors.position.x += state.pointer.x * animation.parallax
    vectors.position.y += state.pointer.y * animation.parallax * 0.45
    camera.position.copy(vectors.position)
    vectors.look.copy(vectors.target)
    camera.lookAt(vectors.look)
    if (Math.abs(damped.current - progress.current) > 0.00005) invalidate()
  })
  return null
}
