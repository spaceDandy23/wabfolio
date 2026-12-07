export const categories = ['All work', 'Video productions', 'Photography', 'Written works', 'Social media campaigns', 'Creative direction', 'Event coverage'] as const
export type ProjectCategory = Exclude<(typeof categories)[number], 'All work'>
export interface Project {
  id: string
  title: string
  category: ProjectCategory
  thumbnail?: string
  thumbnailAlt?: string
  description: string
  role?: string
  video?: string
  images?: { src: string; alt: string }[]
  externalUrl?: string
  publicationDate?: string
  status: 'draft' | 'published'
  demonstration?: boolean
}

// Add only work with verified credits and permission to publish.
const driveVideo = (id: string) => `https://drive.google.com/file/d/${id}/view`

export const projects: Project[] = [
  { id: 'asean-film-tv-summit-2026', title: 'ASEAN Film & TV Summit 2026', category: 'Social media campaigns', description: 'Social media video content for the ASEAN Film & TV Summit 2026.', video: 'https://www.facebook.com/reel/1065230772561308', externalUrl: 'https://www.facebook.com/reel/1065230772561308', status: 'published' },
  { id: 'juanflix-mobile-app-ad', title: 'JuanFlix Mobile App Ad', category: 'Social media campaigns', description: 'Social media video content promoting the JuanFlix mobile app.', video: 'https://www.facebook.com/reel/1446633773744982', externalUrl: 'https://www.facebook.com/reel/1446633773744982', status: 'published' },
  { id: 'fdcp-year-review-2025', title: 'FDCP Year in Review: Accomplishments 2025', category: 'Social media campaigns', description: 'Social media video content highlighting FDCP accomplishments in 2025.', video: 'https://www.facebook.com/reel/1552258439535763', externalUrl: 'https://www.facebook.com/reel/1552258439535763', status: 'published' },
  { id: 'new-home-philippine-cinema', title: 'The New Home of Philippine Cinema', category: 'Social media campaigns', description: 'Social media video content about the new home of Philippine cinema.', video: 'https://www.facebook.com/reel/3017788921751129', externalUrl: 'https://www.facebook.com/reel/3017788921751129', status: 'published' },
  { id: 'cannes-2025-highlights', title: 'Cannes Film Festival 2025 Highlights', category: 'Social media campaigns', description: 'Social media video highlights from the 2025 Cannes Film Festival.', video: 'https://www.facebook.com/reel/727594999776955', externalUrl: 'https://www.facebook.com/reel/727594999776955', status: 'published' },
  { id: 'pfim-2025-month-coverage', title: 'PFIM 2025: One-Month Coverage Highlights', category: 'Social media campaigns', description: 'Social media video highlights from a month of PFIM 2025 coverage.', video: 'https://www.facebook.com/share/v/1aVsoQ3Hh8/?mibextid=wwXIfr', externalUrl: 'https://www.facebook.com/share/v/1aVsoQ3Hh8/?mibextid=wwXIfr', status: 'published' },
  { id: 'juanflix-mobile-app-teaser', title: 'JuanFlix Mobile App Teaser', category: 'Social media campaigns', description: 'Social media teaser for the JuanFlix mobile app.', video: 'https://www.facebook.com/reel/1455652862342165', externalUrl: 'https://www.facebook.com/reel/1455652862342165', status: 'published' },
  { id: 'juanflix-films-wrap-up', title: 'JuanFlix Films Wrap-Up Trailer', category: 'Social media campaigns', description: 'Social media trailer for the JuanFlix Films wrap-up.', video: 'https://www.facebook.com/reel/857191467119326', externalUrl: 'https://www.facebook.com/reel/857191467119326', status: 'published' },
  { id: 'pfim-2026-tito-valiente', title: 'PFIM 2026: In Memoriam for Tito Genova Valiente', category: 'Video productions', description: 'A PFIM 2026 in memoriam tribute for Tito Genova Valiente.', video: driveVideo('1d8Goe0NosurV2gsTfKdm0-sP7O3b-Wl7'), externalUrl: driveVideo('1d8Goe0NosurV2gsTfKdm0-sP7O3b-Wl7'), status: 'published' },
  { id: 'women-enjoy-your-stay', title: 'Special Citation: Women of Enjoy Your Stay', category: 'Video productions', description: 'Special citation video for Women of Enjoy Your Stay.', video: driveVideo('1HU6ft_ju6pz4BTjwWbpsJ3hhrwBKMiiO'), externalUrl: driveVideo('1HU6ft_ju6pz4BTjwWbpsJ3hhrwBKMiiO'), status: 'published' },
  { id: 'tribute-bing-lao', title: 'Special Tribute: National Artist Bing Lao', category: 'Video productions', description: 'Special tribute video for National Artist Bing Lao.', video: driveVideo('1VNdLtxPQ5uyK_vUOV9VwvvnqcwN2M2TY'), externalUrl: driveVideo('1VNdLtxPQ5uyK_vUOV9VwvvnqcwN2M2TY'), status: 'published' },
  { id: 'tribute-six-classic-films', title: 'Special Tribute: Six Classic Films', category: 'Video productions', description: 'Special tribute video celebrating six classic films.', video: driveVideo('1ZrduGiPH6Tyv_BdgQwBDlzEnwSAdWk6T'), externalUrl: driveVideo('1ZrduGiPH6Tyv_BdgQwBDlzEnwSAdWk6T'), status: 'published' },
  { id: 'tribute-manunuri', title: 'Special Tribute: Manunuri ng Pelikulang Pilipino', category: 'Video productions', description: 'Special tribute video for Manunuri ng Pelikulang Pilipino.', video: driveVideo('1j7BGDfYF9rRFnRf-pAMj5s2nqzT89oig'), externalUrl: driveVideo('1j7BGDfYF9rRFnRf-pAMj5s2nqzT89oig'), status: 'published' },
  { id: 'tribute-hilda-koronel', title: 'Special Tribute: Hilda Koronel', category: 'Video productions', description: 'Special tribute video for Hilda Koronel.', video: driveVideo('11TL7GvxmT7EL-LZj4DLjAxr8qjT57Tug'), externalUrl: driveVideo('11TL7GvxmT7EL-LZj4DLjAxr8qjT57Tug'), status: 'published' },
  { id: 'tribute-vic-del-rosario', title: 'Special Tribute: Vic Del Rosario', category: 'Video productions', description: 'Special tribute video for Vic Del Rosario.', video: driveVideo('1ASCdhHx8EJkrb8vFfBB4rvzPNfv-38Zu'), externalUrl: driveVideo('1ASCdhHx8EJkrb8vFfBB4rvzPNfv-38Zu'), status: 'published' },
  { id: 'tribute-ryan-machado', title: 'Special Tribute: Ryan Machado', category: 'Video productions', description: 'Special tribute video for Ryan Machado.', video: driveVideo('1GCCny9n-KSnKl5XlNICoLVhtwiGnmCzN'), externalUrl: driveVideo('1GCCny9n-KSnKl5XlNICoLVhtwiGnmCzN'), status: 'published' },
  { id: 'tribute-ruby-ruiz', title: 'Special Tribute: Ruby Ruiz', category: 'Video productions', description: 'Special tribute video for Ruby Ruiz.', video: driveVideo('1LC2fNntkogdC7Y5uN5N7pernNT90wW4e'), externalUrl: driveVideo('1LC2fNntkogdC7Y5uN5N7pernNT90wW4e'), status: 'published' },
  { id: 'tribute-jorrybell-agoto', title: 'Special Tribute: Jorrybell Agoto', category: 'Video productions', description: 'Special tribute video for Jorrybell Agoto.', video: driveVideo('1SQzUJEExUkxgr5ZDYZpyhMWEvoZstRul'), externalUrl: driveVideo('1SQzUJEExUkxgr5ZDYZpyhMWEvoZstRul'), status: 'published' },
  { id: 'pfim-asian-cinema-trailer', title: 'PFIM 2025: A Curation of Asian Cinema', category: 'Video productions', description: 'Social media trailer for A Curation of Asian Cinema at PFIM 2025.', video: driveVideo('1eha7MS2m7lp-swQMhSwOcfK59uAgPDmR'), externalUrl: driveVideo('1eha7MS2m7lp-swQMhSwOcfK59uAgPDmR'), status: 'published' },
  { id: 'behind-the-reel-season-2', title: 'Behind the Reel: Season 2 Teaser', category: 'Video productions', description: 'Social media teaser for Behind the Reel Season 2.', video: driveVideo('1v14xRl0w_v03_KEEVa7xnsY2eXgr9XW8'), externalUrl: driveVideo('1v14xRl0w_v03_KEEVa7xnsY2eXgr9XW8'), status: 'published' },
  { id: 'isapelikula-teaser', title: '1saPelikula Teaser', category: 'Video productions', description: 'Teaser video for 1saPelikula.', video: driveVideo('1-AE8nXC0IElb4eWFEWkqDmkFxkNPrxkL'), externalUrl: driveVideo('1-AE8nXC0IElb4eWFEWkqDmkFxkNPrxkL'), status: 'published' },
  { id: 'tribute-jadaone-villarama', title: 'Special Tribute: Antoinette Jadaone & BabyRuth Villarama', category: 'Video productions', description: 'Special tribute video for Antoinette Jadaone and BabyRuth Villarama.', video: driveVideo('1fjBFgUfHIg1gtJMxQsOFv-JtpoNeiYID'), externalUrl: driveVideo('1fjBFgUfHIg1gtJMxQsOFv-JtpoNeiYID'), status: 'published' },
  { id: 'tribute-raquel-villavicencio', title: 'Special Tribute: Raquel Villavicencio', category: 'Video productions', description: 'Special tribute video for Raquel Villavicencio.', video: driveVideo('1ODN4m-7PrQ5KRNDVpa8VkQOrhw_xQBJR'), externalUrl: driveVideo('1ODN4m-7PrQ5KRNDVpa8VkQOrhw_xQBJR'), status: 'published' },
  { id: 'tribute-olivia-lamasan', title: 'Special Tribute: Olivia Lamasan', category: 'Video productions', description: 'Special tribute video for Olivia Lamasan.', video: driveVideo('1hPgQ69_JSY52rtqOrnNog9Vhftw6B1-i'), externalUrl: driveVideo('1hPgQ69_JSY52rtqOrnNog9Vhftw6B1-i'), status: 'published' },
  { id: 'tribute-lee-briones', title: 'Special Tribute: Lee Briones', category: 'Video productions', description: 'Special tribute video for Lee Briones.', video: driveVideo('1tYDDXOjzSBdhdgPIaQNu9o2LvWIzyldL'), externalUrl: driveVideo('1tYDDXOjzSBdhdgPIaQNu9o2LvWIzyldL'), status: 'published' },
  { id: 'tribute-gina-alajar', title: 'Special Tribute: Gina Alajar', category: 'Video productions', description: 'Special tribute video for Gina Alajar.', video: driveVideo('16glJyinyF0aKLSppcDYCEmvI20t1BrGH'), externalUrl: driveVideo('16glJyinyF0aKLSppcDYCEmvI20t1BrGH'), status: 'published' },
  { id: 'tribute-malou-santos', title: 'Special Tribute: Malou Santos', category: 'Video productions', description: 'Special tribute video for Malou Santos.', video: driveVideo('1q1IpN8E_qYXcCB0GWSScGLnmON2UPaXH'), externalUrl: driveVideo('1q1IpN8E_qYXcCB0GWSScGLnmON2UPaXH'), status: 'published' },
  { id: 'script-juanflix-lawag', title: 'JUANFLIX x LAWAG: Omnibus Trailer Script', category: 'Written works', description: 'Video content script.', externalUrl: 'https://docs.google.com/document/d/1IGlXzs4WTRZz8-DO5Lg-gFRWdWhpmIgEPr5x65CCIr8/edit?usp=drivesdk', status: 'published' },
  { id: 'script-ianimate-omnibus', title: 'iAnimate Omnibus Trailer Script', category: 'Written works', description: 'Video content script.', externalUrl: 'https://docs.google.com/document/d/1orlFqELRLWKWdBup8AMzmiS0iha2c8jL-o4hyEvm_TU/edit?usp=drivesdk', status: 'published' },
  { id: 'script-pfim-2025-highlights', title: 'PFIM 2025 Event Highlights Script', category: 'Written works', description: 'Video content script.', externalUrl: 'https://docs.google.com/document/d/1lg5S1P7cAFCndhE8qdRHBcYXabWk7JZBjX_9v4I9iYg/edit?usp=drivesdk', status: 'published' },
  { id: 'script-fdcp-year-review', title: 'FDCP Achievement Wrap-Up 2025 Script', category: 'Written works', description: 'Video content script.', externalUrl: 'https://docs.google.com/document/d/1Q7rpv8QBKAXM7QF-uWREECqwiezHFojI8O5OVkubGYM/edit?usp=drivesdk', status: 'published' },
  { id: 'script-pfim-2026-tribute', title: 'PFIM 2026 Special Tribute Video Script', category: 'Written works', description: 'Video content script.', externalUrl: 'https://docs.google.com/document/d/1kUN34JJM1M85XO8ADojc58UHtgW_gstCS1k4cnGlksQ/edit?usp=drivesdk', status: 'published' },
  { id: 'agricultural-land-teaser-1', title: 'Agricultural Land Preservation — Teaser 1', category: 'Video productions', description: 'Teaser video for the Agricultural Land Preservation project.', video: driveVideo('1ayfEx0FGJeQpcJzYtaMQVlmBiMGYr__C'), status: 'published' },
  { id: 'agricultural-land-teaser-2', title: 'Agricultural Land Preservation — Teaser 2', category: 'Video productions', description: 'Teaser video for the Agricultural Land Preservation project.', video: driveVideo('1gTVRJynghvexAuwG6e6nXoII_knmpRO2'), status: 'published' },
  { id: 'agricultural-land-documentary', title: 'Agricultural Land Preservation', category: 'Video productions', description: 'Documentary concept, written and directed by Khayla.', role: 'Concept, writing, and direction', video: driveVideo('1SFSKvfghZ9rkwr2lIDOkIC9jFQNa1l_X'), status: 'published' },
  { id: 'iirr-event-highlights', title: 'IIRR Event Highlights', category: 'Event coverage', description: 'Highlights from an IIRR event.', video: driveVideo('1vo-ch1yqZhftsvhcPpHVM4VCBwnhzJYd'), status: 'published' },
  { id: 'iirr-urban-gardening', title: 'The Significance of Urban Gardening', category: 'Video productions', description: 'IIRR documentary about the significance of urban gardening.', video: driveVideo('1HTFIn3L61kQeRqoMOnuMQbqyXuJxEbYg'), status: 'published' },
  { id: 'qwarta-entrepreneurship-highlights', title: 'QWARTA Entrepreneurship Training', category: 'Event coverage', description: 'Highlights from an entrepreneurship training with the Queer Workforce Advancement and Resource Training Alliance.', video: driveVideo('1yKO5-cz5X9nG6_6GSiA0PR_f1RHIi5B2'), status: 'published' },
  { id: 'spark-girls-month', title: 'SPARK Philippines: Girls Month', category: 'Event coverage', description: 'Girls Month event coverage for SPARK Philippines.', video: driveVideo('15yxOoacX2Oin2aQVuPSdrUQMrtPs9l9e'), status: 'published' },
]

export function visibleProjects(input: Project[], preview = false): Project[] {
  return input.filter(project => project.status === 'published' && (!project.demonstration || preview))
}

export function safeUrl(value?: string): string | undefined {
  if (!value || value.includes('\\') || [...value].some(character => character.charCodeAt(0) <= 32)) return undefined
  if (value.startsWith('/') && !value.startsWith('//')) return value
  try { return new URL(value).protocol === 'https:' ? value : undefined } catch { return undefined }
}
