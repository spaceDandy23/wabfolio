import { chromium } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import { resumeHtml } from './resume-template'

const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage()
  const html = resumeHtml()
  await page.setContent(html, { waitUntil: 'load' })
  await page.pdf({ path: 'public/khayla-jean-ignacio-resume.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true })
  await writeFile('public/resume.html', html)
  console.info('Generated the two-page public-safe résumé from portfolio data.')
} finally { await browser.close() }
