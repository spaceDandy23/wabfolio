export interface Role {
  organization: string
  title: string
  dates?: string
  type?: string
  location?: string
  skills?: string[]
}

export const experience: Role[] = [
  { organization: 'Film Development Council of the Philippines', title: 'Content Producer', type: 'Full-time', dates: 'April 2025–October 2026', skills: ['Scriptwriting', 'Research', 'Event photography', 'Content production'] },
  { organization: 'Silverline Storyscapes', title: 'Writer, Production and Creative Director, Production Assistant', type: 'Freelance', dates: 'July 2024–July 2025', skills: ['Scriptwriting', 'Creative direction', 'Production assistance'] },
  { organization: 'AA De Guzman Design and Construction', title: 'Executive Secretary', type: 'Full-time', dates: 'September 2023–May 2024', skills: ['Stakeholder coordination', 'Administrative assistance', 'Organization', 'Social media management', 'Customer service'] },
  { organization: 'Pulong Kabyawan Agricultural Farm & Café Pulilan', title: 'Executive Secretary, Content Producer and Social Media Manager' },
  { organization: '12th Pulilan Mandala Art Festival', title: 'Event & Program Coordinator, Content Producer and Social Media Manager' },
  { organization: 'Freelance', title: 'Social Media Manager, Graphic Editor, Content Producer and Writer', dates: 'March 2022–August 2023', skills: ['Marketing', 'Business development strategy', 'Creative writing', 'Creative content creation'] },
  { organization: 'ElevatIQ Inc.', title: 'Digital Marketing Intern', type: 'Remote', location: 'Mississauga, Ontario, Canada', dates: 'July 2022–August 2022', skills: ['Content development', 'Marketing copy editing', 'SEO copywriting', 'Audio transcription'] },
]
