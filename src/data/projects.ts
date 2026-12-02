export const categories = ['All work', 'Video productions', 'Photography', 'Written works', 'Social media campaigns', 'Creative direction', 'Event coverage'] as const
export type ProjectCategory = Exclude<(typeof categories)[number], 'All work'>
export interface Project {
  id: string
  title: string
  category: ProjectCategory
  thumbnail: string
  thumbnailAlt?: string
  description: string
  role: string
  video?: string
  images?: { src: string; alt: string }[]
  externalUrl?: string
  publicationDate?: string
  status: 'draft' | 'published'
  demonstration?: boolean
}

// Add only work with verified credits and permission to publish.
export const projects: Project[] = []

export function visibleProjects(input: Project[], preview = false): Project[] {
  return input.filter(project => project.status === 'published' && (!project.demonstration || preview))
}

export function safeUrl(value?: string): string | undefined {
  if (!value || value.includes('\\') || [...value].some(character => character.charCodeAt(0) <= 32)) return undefined
  if (value.startsWith('/') && !value.startsWith('//')) return value
  try { return new URL(value).protocol === 'https:' ? value : undefined } catch { return undefined }
}
