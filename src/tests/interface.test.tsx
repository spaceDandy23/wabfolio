import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProjectModal } from '../components/ui/ProjectModal'
import { Navigation } from '../components/ui/Navigation'
import { PortfolioContent } from '../components/ui/PortfolioContent'
import { demoProjects } from '../data/demoProjects'

afterEach(cleanup)

describe('project detail dialog', () => {
  it('shows verified fields, starts with close focused, closes with Escape, and returns focus', async () => {
    const user = userEvent.setup()
    const close = vi.fn()
    const opener = document.createElement('button')
    document.body.append(opener)
    opener.focus()
    const view = render(<ProjectModal project={demoProjects[0]} onClose={close} />)
    expect(screen.getByRole('dialog', { name: 'A study in light' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close project' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(close).toHaveBeenCalledOnce()
    view.unmount()
    expect(opener).toHaveFocus()
    opener.remove()
  })
  it('keeps tab focus inside the modal and has no autoplay media', async () => {
    const user = userEvent.setup()
    render(<ProjectModal project={{ ...demoProjects[0], video: '/film.mp4' }} onClose={() => {}} />)
    await user.tab({ shift: true })
    expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement)
    expect(document.querySelector('video')).not.toHaveAttribute('autoplay')
    expect(document.querySelector('video')).toHaveAttribute('preload', 'none')
  })
  it.each([
    ['Google Drive', 'https://drive.google.com/file/d/abc_123/view', 'Video player: Embed test', 'https://drive.google.com/file/d/abc_123/preview'],
    ['Facebook reel', 'https://www.facebook.com/reel/123456', 'Facebook video player: Embed test', 'https://www.facebook.com/plugins/video.php'],
    ['Facebook share', 'https://www.facebook.com/share/v/abc123/?mibextid=example', 'Facebook video player: Embed test', 'https://www.facebook.com/plugins/video.php'],
  ])('embeds %s project videos', (_, video, title, expectedSrc) => {
    render(<ProjectModal project={{ ...demoProjects[0], title: 'Embed test', video }} onClose={() => {}} />)
    const playerUrl = new URL((screen.getByTitle(title) as HTMLIFrameElement).src)
    expect(`${playerUrl.origin}${playerUrl.pathname}`).toBe(expectedSrc)
    if (video.startsWith('https://www.facebook.com/')) {
      expect(playerUrl.searchParams.get('href')).toBe(video)
    }
  })
})

describe('essential HTML portfolio', () => {
  it('contains all professional information without requiring WebGL', () => {
    render(<PortfolioContent projects={[]} onProject={() => {}} />)
    expect(screen.getByRole('heading', { name: /beyond the frame/i, level: 1 })).toBeInTheDocument()
    expect(screen.getByText('Film Development Council of the Philippines')).toBeVisible()
    expect(screen.getByText('Bulacan State University')).toBeVisible()
    expect(screen.getByRole('link', { name: /let’s talk/i })).toHaveAttribute('href', 'mailto:i.khaylajean@gmail.com')
    expect(screen.getByText('Good stories are worth the wait.')).toBeVisible()
    expect(screen.queryByText('A study in light')).not.toBeInTheDocument()
  })
  it('offers every section and an accessible mobile menu', async () => {
    const user = userEvent.setup()
    render(<Navigation active="home" mode="standard" onToggleMode={() => {}} cinematicAvailable />)
    await user.click(screen.getByRole('button', { name: 'Open navigation' }))
    expect(screen.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true')
    for (const label of ['Home', 'About', 'Experience', 'Skills', 'Work', 'Contact']) expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', `#${label.toLowerCase()}`)
    await user.click(screen.getByRole('link', { name: 'About' }))
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false')
  })
})
