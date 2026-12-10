import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test('every chapter is reachable and the camera journey reverses back home', async ({ page }, testInfo) => {
  // A complete software-rendered WebGL tour needs a larger budget on shared CI hosts.
  test.setTimeout(180000)
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Beyond the frame.', level: 1 })).toBeVisible()
  await expect(page.locator('.studio-shell')).toHaveAttribute('data-ready', 'true')
  await expect(page.locator('.sparkle').first()).toHaveCSS('animation-name', 'star-shimmer')
  for (const section of ['about', 'experience', 'skills', 'work', 'contact', 'home']) {
    if (testInfo.project.name === 'mobile') await page.getByRole('button', { name: 'Open navigation' }).click()
    await page.getByRole('navigation').getByRole('link', { name: new RegExp(`^${section}$`, 'i') }).click()
    await expect(page.locator('.portfolio')).toHaveAttribute('data-section', section)
    const heading = page.locator(`#${section} h1, #${section} h2`)
    await expect(heading).toBeInViewport()
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  expect(errors).toEqual([])
})

test('the opening CTA reaches the gallery and scrolling reverses the journey', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.studio-shell')).toHaveAttribute('data-ready', 'true')
  await page.getByRole('link', { name: 'Explore my work' }).click()
  await expect(page.locator('.portfolio')).toHaveAttribute('data-section', 'work')
  await expect(page.locator('.project-card')).toHaveCount(8)
  const pagination = page.getByRole('navigation', { name: 'Project pages' })
  await expect(pagination).toContainText('Page 1 of 5')
  await pagination.getByRole('button', { name: 'Next page' }).click()
  await expect(pagination).toContainText('Page 2 of 5')
  await expect(page.locator('.project-card')).toHaveCount(8)
  await page.mouse.wheel(0, -1300)
  await expect(page.locator('.portfolio')).not.toHaveAttribute('data-section', 'work')
})

test('contact links and the résumé download work from the closing chapter', async ({ page }, testInfo) => {
  await page.goto('/#contact')
  await expect(page.locator('.studio-shell')).toHaveAttribute('data-ready', 'true')
  await expect(page.getByRole('link', { name: 'i.khaylajean@gmail.com' })).toHaveAttribute('href', 'mailto:i.khaylajean@gmail.com')
  const downloadEvent = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download résumé' }).click()
  const resume = await downloadEvent
  expect(resume.suggestedFilename()).toBe('khayla-jean-ignacio-resume.pdf')
  const downloadedPath = testInfo.outputPath('downloaded-resume.pdf')
  await resume.saveAs(downloadedPath)
  expect((await readFile(downloadedPath)).subarray(0, 4).toString()).toBe('%PDF')
})

test('standard view persists and reduced motion always uses the accessible portfolio', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.studio-shell')).toHaveAttribute('data-ready', 'true')
  await page.getByRole('button', { name: 'Switch to standard view', exact: true }).click()
  await expect(page.locator('.portfolio')).toHaveAttribute('data-mode', 'standard')
  await expect(page.locator('canvas')).toHaveCount(0)
  await page.reload()
  await expect(page.locator('.portfolio')).toHaveAttribute('data-mode', 'standard')
  await page.getByRole('button', { name: 'Switch to cinematic view', exact: true }).click()
  await expect(page.locator('.portfolio')).toHaveAttribute('data-mode', 'cinematic')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.portfolio')).toHaveAttribute('data-mode', 'standard')
  await expect(page.locator('.sparkle').first()).toHaveCSS('animation-name', 'none')
  await expect(page.locator('canvas')).toHaveCount(0)
  await expect(page.getByText('Bulacan State University')).toBeVisible()
})

test('development gallery modal opens, traps focus, closes, and restores focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/?preview=1#work')
  const project = page.getByRole('button', { name: /a study in light/i })
  await project.click()
  const dialog = page.getByRole('dialog', { name: 'A study in light' })
  await expect(dialog).toBeVisible()
  await expect(page.getByRole('button', { name: 'Close project' })).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(page.getByRole('button', { name: 'Close project' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(project).toBeFocused()
})

test('WebGL initialization failure and context loss both keep the portfolio usable', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...args: Parameters<typeof original>) {
      if (String(args[0]).startsWith('webgl')) return null
      return original.apply(this, args)
    } as typeof original
  })
  await page.goto('/')
  await expect(page.locator('.portfolio')).toHaveAttribute('data-mode', 'standard')
  await expect(page.getByText('Film Development Council of the Philippines')).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(0)
})

test('losing an active graphics context switches to standard view', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.studio-shell')).toHaveAttribute('data-ready', 'true')
  await page.locator('canvas').evaluate(canvas => canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true })))
  await expect(page.locator('.portfolio')).toHaveAttribute('data-mode', 'standard')
  await expect(page.getByRole('status')).toContainText('complete portfolio')
})

test('a failed studio code download preserves the complete HTML portfolio', async ({ page }) => {
  await page.route('**/src/components/experience/Experience.tsx*', route => route.abort())
  await page.goto('/')
  await expect(page.getByRole('status')).toContainText('complete portfolio')
  await expect(page.locator('.portfolio')).toHaveAttribute('data-mode', 'standard')
  await expect(page.getByText('Film Development Council of the Philippines')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Download résumé' })).toBeVisible()
})
