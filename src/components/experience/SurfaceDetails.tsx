import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three'
import { materials } from '../objects/resources'

export function SurfaceDetails() {
  const invalidate = useThree(state => state.invalidate)
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256; canvas.height = 128
    const context = canvas.getContext('2d')
    if (!context) return
    context.fillStyle = '#f1e6d8'; context.fillRect(0, 0, 256, 128)
    for (let i = 0; i < 140; i++) {
      const y = (i * 37.7) % 128
      context.strokeStyle = `rgba(82, 51, 29, ${0.015 + (i % 5) * 0.01})`
      context.lineWidth = 0.3 + (i % 3) * 0.3
      context.beginPath(); context.moveTo(0, y)
      context.bezierCurveTo(60, y + (i % 7), 180, y - (i % 4), 256, y)
      context.stroke()
    }
    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    texture.wrapS = texture.wrapT = RepeatWrapping
    const woods = [materials.wood, materials.lightWood, materials.darkWood]
    for (const material of woods) { material.map = texture; material.needsUpdate = true }
    invalidate()
    return () => { for (const material of woods) { material.map = null; material.needsUpdate = true }; texture.dispose() }
  }, [invalidate])
  return null
}
