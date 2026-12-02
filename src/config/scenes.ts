export const scenes = [
  { id: 'home', label: 'Home', title: 'The opening shot', start: 0, end: 0.15 },
  { id: 'about', label: 'About', title: 'Behind the story', start: 0.15, end: 0.3 },
  { id: 'experience', label: 'Experience', title: 'The production journey', start: 0.3, end: 0.5 },
  { id: 'skills', label: 'Skills', title: 'The creative toolkit', start: 0.5, end: 0.65 },
  { id: 'work', label: 'Work', title: 'Beyond the frame', start: 0.65, end: 0.85 },
  { id: 'contact', label: 'Contact', title: 'The closing shot', start: 0.85, end: 1 },
] as const
export type SectionId = (typeof scenes)[number]['id']
export const headerOffset = 110
