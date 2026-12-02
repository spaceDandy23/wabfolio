import { scenes } from '../config/scenes'

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, Number.isFinite(value) ? value : 0))
export const normalizeScroll = (top: number, height: number, viewport: number) => height <= viewport ? 0 : clamp(top / (height - viewport))
export const sectionScrollTop = (top: number, offset: number) => Math.max(0, top - offset)
export function activeSection(progress: number) {
  return [...scenes].reverse().find(scene => clamp(progress) >= scene.start) ?? scenes[0]
}
export function mapScrollToJourney(top: number, anchors: number[]) {
  // Native anchor scrolling rounds to device pixels; section measurements may not.
  const nearby = anchors.find(anchor => Math.abs(anchor - top) < 1)
  if (nearby !== undefined) top = nearby
  if (top <= anchors[0]) return 0
  if (top >= anchors[6]) return 1
  for (let i = 0; i < scenes.length; i++) {
    if (top < anchors[i + 1]) {
      const local = clamp((top - anchors[i]) / Math.max(1, anchors[i + 1] - anchors[i]))
      return scenes[i].start + local * (scenes[i].end - scenes[i].start)
    }
  }
  return 1
}
