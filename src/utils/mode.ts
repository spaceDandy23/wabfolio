export type ExperienceMode = 'cinematic' | 'standard'
export function chooseMode(saved: string | null, reducedMotion: boolean, webgl: boolean): ExperienceMode {
  return reducedMotion || !webgl || saved === 'standard' ? 'standard' : 'cinematic'
}
export function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch { return false }
}
