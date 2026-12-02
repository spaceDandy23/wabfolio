import { readFile, writeFile } from 'node:fs/promises'
import { renderToString } from 'react-dom/server'
import App from '../src/App'
import { portfolio } from '../src/data/portfolio'
import { resumeHtml } from './resume-template'

const html = await readFile('dist/index.html', 'utf8')
const content = renderToString(<App />)
const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: portfolio.name,
  jobTitle: ['Content Producer', 'Storyteller', 'Creative Director'],
  email: `mailto:${portfolio.email}`, description: portfolio.introduction,
  alumniOf: { '@type': 'CollegeOrUniversity', name: portfolio.education.institution },
}
await writeFile('dist/index.html', html.replace('<!--app-html-->', content).replace('</head>', `<script type="application/ld+json">${JSON.stringify(person).replaceAll('<', '\\u003c')}</script></head>`))
await writeFile('dist/resume.html', resumeHtml())
console.info('Pre-rendered the complete HTML portfolio and printable résumé.')
