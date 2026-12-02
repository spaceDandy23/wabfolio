import type { Project } from './projects'

// Imported only by a development build, and shown only at ?preview=1.
export const demoProjects: Project[] = [{
  id: 'studio-study',
  title: 'A study in light',
  category: 'Photography',
  thumbnail: '/art/light-study.svg',
  thumbnailAlt: 'An abstract architectural study in warm light and burgundy',
  description: 'A development-only composition for testing this gallery. This is illustrative interface artwork, not a professional project or a claim of authorship by Khayla.',
  role: 'Interface demonstration — no professional credit',
  images: [{ src: '/art/light-study.svg', alt: 'Abstract arch, sunlight and shadows' }, { src: '/art/landscape.svg', alt: 'Abstract landscape in muted earth tones' }],
  status: 'published',
  demonstration: true,
}]
