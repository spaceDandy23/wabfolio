import { describe, expect, it } from 'vitest'
import { normalizeScroll, activeSection, mapScrollToJourney, sectionScrollTop } from '../utils/scroll'
import { sampleCamera } from '../config/camera'
import { scenes } from '../config/scenes'
import { visibleProjects, safeUrl, type Project } from '../data/projects'
import { chooseMode } from '../utils/mode'

describe('scroll choreography', () => {
  it('clamps overscroll and handles a document with no scroll range', () => {
    expect(normalizeScroll(-40, 1000, 100)).toBe(0)
    expect(normalizeScroll(1000, 1000, 100)).toBe(1)
    expect(normalizeScroll(100, 100, 100)).toBe(0)
    expect(normalizeScroll(450, 1000, 100)).toBe(0.5)
  })
  it('uses inclusive section starts and resolves the last frame', () => {
    for (const scene of scenes) expect(activeSection(scene.start).id).toBe(scene.id)
    expect(activeSection(1).id).toBe('contact')
    expect(activeSection(-1).id).toBe('home')
  })
  it('maps uneven HTML sections to the same camera boundaries in either direction', () => {
    const anchors = [0, 100, 400, 1000, 1600, 2100, 2500]
    expect(mapScrollToJourney(400, anchors)).toBe(0.3)
    expect(mapScrollToJourney(2100, anchors)).toBe(0.85)
    expect(mapScrollToJourney(250, anchors)).toBeCloseTo(0.225)
    expect(mapScrollToJourney(-40, anchors)).toBe(0)
    expect(mapScrollToJourney(9999, anchors)).toBe(1)
    expect(sectionScrollTop(600, 96)).toBe(504)
  })
  it('snaps subpixel scroll rounding to the intended navigation boundary', () => {
    const anchors = [0, 100, 400, 1000, 1600.4, 2100, 2500]
    expect(mapScrollToJourney(1600, anchors)).toBe(0.65)
  })
})

describe('camera interpolation', () => {
  it('is continuous, finite, and clear of the studio furniture through the journey', () => {
    let previous = sampleCamera(0)
    for (let i = 1; i <= 1000; i++) {
      const next = sampleCamera(i / 1000)
      expect(next.position.distanceTo(previous.position)).toBeLessThan(0.3)
      expect(next.position.z).toBeGreaterThan(4)
      expect(next.position.y).toBeGreaterThan(2)
      expect(next.target.toArray().every(Number.isFinite)).toBe(true)
      previous = next
    }
  })
  it('is deterministic when reversing and supports a mobile composition', () => {
    const forward = sampleCamera(0.35)
    sampleCamera(0.8)
    expect(sampleCamera(0.35).position.equals(forward.position)).toBe(true)
    expect(sampleCamera(0.35, true).position.z).toBeGreaterThan(forward.position.z)
  })
})

describe('published work and safe assets', () => {
  const base: Project = { id: 'test', title: 'Test', category: 'Photography', description: 'Test', role: 'Photographer', thumbnail: '/test.svg', status: 'draft' }
  it('never leaks a draft or demonstration into production', () => {
    const input: Project[] = [base, { ...base, id: 'demo', status: 'published', demonstration: true }, { ...base, id: 'real', status: 'published' }]
    expect(visibleProjects(input, false).map(p => p.id)).toEqual(['real'])
    expect(visibleProjects(input, true).map(p => p.id)).toEqual(['demo', 'real'])
  })
  it('rejects executable and protocol-relative URLs', () => {
    expect(safeUrl('javascript:alert(1)')).toBeUndefined()
    expect(safeUrl('//untrusted.test')).toBeUndefined()
    expect(safeUrl('/assets/work.webp')).toBe('/assets/work.webp')
    expect(safeUrl('https://example.com/work')).toBe('https://example.com/work')
  })
})

describe('accessible mode preference', () => {
  it('always respects reduced motion and unavailable WebGL', () => {
    expect(chooseMode('cinematic', true, true)).toBe('standard')
    expect(chooseMode('cinematic', false, false)).toBe('standard')
    expect(chooseMode('standard', false, true)).toBe('standard')
    expect(chooseMode(null, false, true)).toBe('cinematic')
  })
})
