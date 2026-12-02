import { chromium, devices, expect } from '@playwright/test'
import { writeFile } from 'node:fs/promises'

const browser = await chromium.launch({ headless: true })
const checks: Record<string, unknown> = {}
try {
  const staticContext = await browser.newContext({ javaScriptEnabled: false })
  const staticPage = await staticContext.newPage()
  await staticPage.goto('http://127.0.0.1:4173/')
  await expect(staticPage.getByText('Film Development Council of the Philippines')).toBeVisible()
  await expect(staticPage.getByRole('heading', { name: 'Beyond the frame.', level: 1 })).toBeVisible()
  checks.noJavaScriptContent = true
  await staticContext.close()

  const reduced = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await reduced.newPage()
  const requested: string[] = [], errors: string[] = []
  page.on('request', request => requested.push(request.url()))
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto('http://127.0.0.1:4173/?preview=1')
  await expect(page.locator('.portfolio')).toHaveAttribute('data-mode', 'standard')
  await expect(page.getByText('A study in light')).toHaveCount(0)
  await expect(page.locator('canvas')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Switch to cinematic view', exact: true })).toBeDisabled()
  expect(requested.some(url => /\/(three-|studio-|Experience-)/.test(url))).toBe(false)
  expect(errors).toEqual([])
  const person = await page.locator('script[type="application/ld+json"]').textContent()
  expect(JSON.parse(person ?? '{}').name).toBe('Khayla Jean Ignacio')
  checks.production = { noDemo: true, noHydrationErrors: true, standardModeSkips3DBundles: true, personMetadata: true }
  await reduced.close()

  const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
  const desktopPage = await desktop.newPage()
  const desktopErrors: string[] = []
  desktopPage.on('pageerror', error => desktopErrors.push(error.message))
  await desktopPage.goto('http://127.0.0.1:4173/')
  await expect(desktopPage.locator('.studio-shell')).toHaveAttribute('data-ready', 'true', { timeout: 30000 })
  await desktopPage.screenshot({ path: 'artifacts/screenshots/production-desktop-home.png' })
  await desktopPage.getByRole('navigation').getByRole('link', { name: 'Work', exact: true }).click()
  await expect(desktopPage.locator('.portfolio')).toHaveAttribute('data-section', 'work')
  await desktopPage.waitForTimeout(1500)
  await desktopPage.screenshot({ path: 'artifacts/screenshots/production-desktop-work.png' })
  expect(desktopErrors).toEqual([])
  checks.desktop = { studioReady: true, galleryNavigation: true, errors: desktopErrors }
  await desktop.close()

  const phone = await browser.newContext({ ...devices['iPhone 13'] })
  const mobile = await phone.newPage()
  const mobileErrors: string[] = []
  mobile.on('pageerror', error => mobileErrors.push(error.message))
  await mobile.goto('http://127.0.0.1:4173/')
  await expect(mobile.locator('.studio-shell')).toHaveAttribute('data-ready', 'true', { timeout: 30000 })
  await mobile.getByRole('button', { name: 'Open navigation' }).click()
  await mobile.getByRole('navigation').getByRole('link', { name: 'Contact', exact: true }).click()
  await expect(mobile.locator('.portfolio')).toHaveAttribute('data-section', 'contact')
  await mobile.waitForTimeout(1800)
  await expect(mobile.locator('.site-header')).toBeInViewport()
  await expect(mobile.getByRole('button', { name: 'Open navigation' })).toBeVisible()
  const metrics = await mobile.evaluate(() => {
    const header = document.querySelector('.site-header')!.getBoundingClientRect()
    return { headerTop: header.top, headerHeight: header.height, viewportWidth: window.innerWidth, scrollWidth: document.documentElement.scrollWidth }
  })
  expect(metrics.headerTop).toBe(0)
  expect(metrics.scrollWidth).toBe(metrics.viewportWidth)
  await mobile.screenshot({ path: 'artifacts/screenshots/production-mobile-contact.png', scale: 'css' })
  const download = mobile.getByRole('link', { name: 'Download résumé' })
  await download.scrollIntoViewIfNeeded()
  await expect(download).toBeInViewport()
  const downloadEvent = mobile.waitForEvent('download')
  await download.click()
  const file = await downloadEvent
  expect(file.suggestedFilename()).toBe('khayla-jean-ignacio-resume.pdf')
  expect(await file.failure()).toBeNull()
  checks.mobile = { ...metrics, pdfDownloaded: true, errors: mobileErrors }
  expect(mobileErrors).toEqual([])
  await phone.close()
  await writeFile('artifacts/production-checks.json', JSON.stringify(checks, null, 2))
  console.info(JSON.stringify(checks))
} finally { await browser.close() }
