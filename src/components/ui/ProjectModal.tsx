import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X, ExternalLink } from 'lucide-react'
import { safeUrl, type Project } from '../../data/projects'

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const focusables = dialog.current?.querySelectorAll<HTMLElement>('button, a[href], video[controls], [tabindex="0"]')
      if (!focusables?.length) return
      const first = focusables[0], last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', keyboard)
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', keyboard); previousFocus?.focus() }
  }, [onClose])
  const video = safeUrl(project.video), external = safeUrl(project.externalUrl)
  return createPortal(<div className="modal-backdrop" onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" aria-describedby="project-description" ref={dialog}>
      <button ref={closeButton} className="modal-close" aria-label="Close project" onClick={onClose}><X /></button>
      <div className="project-modal-copy">
        <p className="eyebrow">{project.category}{project.demonstration && ' · Development preview'}</p>
        <h2 id="project-title">{project.title}</h2>
        <p id="project-description">{project.description}</p>
        <p className="project-role"><strong>Role</strong> {project.role}</p>
        {project.publicationDate && <p><strong>Published</strong> <time dateTime={project.publicationDate}>{project.publicationDate}</time></p>}
      </div>
      {video && <video controls playsInline preload="none" poster={safeUrl(project.thumbnail)} src={video} aria-label={project.title} />}
      {(project.images ?? [{ src: project.thumbnail, alt: project.thumbnailAlt ?? project.title }]).map((img, i) => safeUrl(img.src) && <img key={`${img.src}-${i}`} src={safeUrl(img.src)} alt={img.alt} loading="lazy" />)}
      {external && <a className="button button-dark" href={external} target="_blank" rel="noopener noreferrer">View project <ExternalLink size={16} /></a>}
    </div>
  </div>, document.body)
}
