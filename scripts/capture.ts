import { chromium, devices } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'

await mkdir('artifacts/screenshots', { recursive: true })
const browser = await chromium.launch({ headless: true })
const errors: string[] = []
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto('http://127.0.0.1:5173/')
  await page.locator('.studio-shell[data-ready="true"]').waitFor({ timeout: 30000 })
  await page.screenshot({ path: 'artifacts/screenshots/desktop-home.png' })
  for (const section of ['about', 'experience', 'skills', 'work', 'contact']) {
    await page.getByRole('navigation').getByRole('link', { name: new RegExp(`^${section}$`, 'i') }).click()
    await page.locator(`.portfolio[data-section="${section}"]`).waitFor()
    await page.waitForTimeout(1600)
    await page.screenshot({ path: `artifacts/screenshots/desktop-${section}.png` })
  }
  await page.getByRole('button', { name: 'Switch to standard view', exact: true }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Home', exact: true }).click()
  await page.waitForTimeout(1500)
  await page.screenshot({ path: 'artifacts/screenshots/standard-home.png' })
  const phone = await browser.newPage({ ...devices['iPhone 13'], defaultBrowserType: undefined } as Parameters<typeof browser.newPage>[0])
  phone.on('pageerror', error => errors.push(error.message))
  await phone.goto('http://127.0.0.1:5173/')
  await phone.locator('.studio-shell[data-ready="true"]').waitFor({ timeout: 30000 })
  await phone.screenshot({ path: 'artifacts/screenshots/mobile-home.png' })
  await phone.getByRole('button', { name: 'Open navigation' }).click()
  await phone.screenshot({ path: 'artifacts/screenshots/mobile-menu.png' })
  await phone.getByRole('navigation').getByRole('link', { name: 'Contact', exact: true }).click()
  await phone.locator('.portfolio[data-section="contact"]').waitFor()
  await phone.waitForTimeout(1600)
  await phone.screenshot({ path: 'artifacts/screenshots/mobile-contact.png' })
  await writeFile('artifacts/browser-errors.json', JSON.stringify(errors, null, 2))
  console.info(JSON.stringify({ screenshots: 10, browserErrors: errors }))
} finally { await browser.close() }
