import { useState } from 'react'
import { Aperture, Camera, ChevronLeft, ChevronRight, Clapperboard, Download, Film, Frame, GraduationCap, Grid2X2, Mail, PenLine } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
import { experience } from '../../data/experience'
import { creativeTools, skillGroups } from '../../data/skills'
import { categories, safeUrl, type Project } from '../../data/projects'
import { assets } from '../../config/assets'

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow section-label"><span />{children}</p>
}

function IntroductionScene() {
  return <section id="home" className="chapter introduction" aria-labelledby="intro-title">
    <div className="intro-copy">
      <SectionLabel>A life in stories</SectionLabel>
      <h1 id="intro-title" aria-label="Beyond the frame.">Beyond<br /><span>the frame.</span><span className="title-star" aria-hidden="true">✳</span></h1>
      <div className="intro-name"><span className="fine-line" /><p>KHAYLA JEAN IGNACIO</p></div>
      <p className="professional-title">Content Producer <span>·</span> Storyteller<br className="mobile-break" /> <span>·</span> Creative Director</p>
      <p className="intro-tagline">{portfolio.tagline}</p>
      <p className="intro-description">{portfolio.introduction}</p>
      <a className="button button-dark" href="#work">Explore my work <Frame size={17} strokeWidth={1.5} aria-hidden="true" /></a>
    </div>
    <div className="studio-caption" aria-hidden="true"><span className="caption-cross">+</span><div>THE CREATIVE STUDIO<span>A space for ideas to become something.</span></div></div>
    <div className="intro-bottom"><a href="#about" className="scroll-cue"><span className="scroll-mouse"><span /></span>Scroll to step inside</a><p>A little curiosity. A different perspective.</p><span className="small-aperture"><Aperture size={21} strokeWidth={1} /></span></div>
  </section>
}

function AboutScene() {
  return <section id="about" className="chapter about" aria-labelledby="about-title">
    <div className="section-copy">
      <SectionLabel>Behind the story</SectionLabel>
      <h2 id="about-title">A creative mind.<br /><em>A considered approach.</em></h2>
      <div className="body-copy">{portfolio.biography.map(p => <p key={p}>{p}</p>)}</div>
      <div className="education">
        <GraduationCap strokeWidth={1.2} size={26} aria-hidden="true" />
        <div><p className="eyebrow">The foundation</p><h3>{portfolio.education.degree}</h3><p>{portfolio.education.institution} <span>· {portfolio.education.years}</span></p><span className="honor">{portfolio.education.distinction}</span><p className="education-honors">{portfolio.education.honors}</p></div>
      </div>
    </div>
    <p className="scene-note"><span />Every meaningful story begins with paying attention.</p>
  </section>
}

function ExperienceScene() {
  return <section id="experience" className="chapter experience" aria-labelledby="experience-title">
    <div className="section-copy">
      <SectionLabel>The production journey</SectionLabel>
      <h2 id="experience-title">Many roles.<br /><em>One creative thread.</em></h2>
      <p className="section-intro">From the first draft to the final detail. The people, places, and productions that have shaped my practice.</p>
      <ol className="timeline">{experience.map(role => <li key={role.organization}>
        <div className="timeline-meta">{role.dates && <span>{role.dates}</span>}{role.type && <span className="employment-type">{role.type}</span>}</div>
        <h3>{role.organization}</h3><p className="role-title">{role.title}</p>
        {role.location && <p className="role-location">{role.location}</p>}
        {role.skills && <ul className="tags" aria-label="Relevant skills">{role.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>}
      </li>)}</ol>
    </div>
    <p className="scene-note"><span />Creativity in the details. Structure behind the scenes.</p>
  </section>
}

const icons = { pen: PenLine, camera: Camera, frame: Frame, grid: Grid2X2 }
function SkillsScene() {
  return <section id="skills" className="chapter skills" aria-labelledby="skills-title">
    <div className="section-copy">
      <SectionLabel>The creative toolkit</SectionLabel>
      <h2 id="skills-title">Ideas, meet<br /><em>possibility.</em></h2>
      <div className="skill-grid">{skillGroups.map(group => {
        const Icon = icons[group.icon]
        return <article key={group.title} className="skill-group"><Icon size={24} strokeWidth={1.2} aria-hidden="true" /><h3>{group.title}</h3><p>{group.description}</p><ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>
      })}</div>
      <div className="toolkit"><p className="eyebrow">Tools of the trade</p><ul>{creativeTools.map(tool => <li key={tool}>{tool}</li>)}</ul></div>
    </div>
  </section>
}

function GalleryScene({ projects, onProject }: { projects: Project[]; onProject: (project: Project) => void }) {
  const [category, setCategory] = useState<string>('All work')
  const [page, setPage] = useState(1)
  const filtered = projects.filter(p => category === 'All work' || p.category === category)
  const pageSize = 8
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const pagedProjects = filtered.slice((page - 1) * pageSize, page * pageSize)
  return <section id="work" className="chapter work" aria-labelledby="work-title">
    <div className="section-copy">
      <SectionLabel>The screening room</SectionLabel>
      <h2 id="work-title">Made with intent.<br /><em>Meant to be felt.</em></h2>
      <p className="section-intro">Stories on screen. Moments in focus. Words that stay.</p>
      {projects.length > 0 ? <>
        <div className="project-filters" role="group" aria-label="Filter projects">{categories.filter(c => c === 'All work' || projects.some(p => p.category === c)).map(c => <button key={c} aria-pressed={category === c} onClick={() => { setCategory(c); setPage(1) }}>{c}</button>)}</div>
        <div className="project-grid">{pagedProjects.map(project => <button key={project.id} className="project-card" onClick={() => onProject(project)}>
          <span className="project-card-preview" aria-hidden="true"><Film size={28} strokeWidth={1.2} /><span>WATCH FILM</span></span><span className="eyebrow">{project.category}{project.demonstration && ' · Demo'}</span><h3>{project.title}</h3><span className="project-open">Watch story <Film size={16} /></span>
        </button>)}</div>
        {pageCount > 1 && <nav className="project-pagination" aria-label="Project pages"><button aria-label="Previous page" onClick={() => setPage(current => Math.max(1, current - 1))} disabled={page === 1}><ChevronLeft size={16} /></button><span>Page {page} of {pageCount}</span><button aria-label="Next page" onClick={() => setPage(current => Math.min(pageCount, current + 1))} disabled={page === pageCount}><ChevronRight size={16} /></button></nav>}
      </> : <div className="gallery-empty"><div className="empty-frame"><Clapperboard size={35} strokeWidth={1} aria-hidden="true" /></div><p className="eyebrow">A collection in the making</p><h3>Good stories are worth the wait.</h3><p>A selection of work will be shared here soon.<br />In the meantime, let’s talk about what we could create.</p><a className="text-link" href={`mailto:${portfolio.email}`}>Get in touch <Mail size={15} /></a></div>}
      <p className="gallery-categories">Film & video <span>/</span> Photography <span>/</span> Words <span>/</span> Digital stories</p>
    </div>
  </section>
}

function ContactScene() {
  return <section id="contact" className="chapter contact" aria-labelledby="contact-title">
    <div className="section-copy">
      <SectionLabel>The closing shot. A new beginning.</SectionLabel>
      <h2 id="contact-title">Let’s create<br />something<br /><em>meaningful.</em></h2>
      <p className="section-intro">Have a story in mind?<br />I’d love to help bring it into the world.</p>
      <a className="contact-email" href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
      <div className="contact-actions"><a className="button button-dark" href={`mailto:${portfolio.email}`}>Let’s talk <Mail size={17} strokeWidth={1.5} /></a><a className="button button-outline" href={assets.resume} download>Download résumé <Download size={16} strokeWidth={1.5} /></a></div>
      {portfolio.socials.length > 0 && <div className="socials">{portfolio.socials.map(link => safeUrl(link.url) && <a key={link.label} href={safeUrl(link.url)} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div>}
      <p className="closing-signature">With curiosity, always.<span>Khayla</span></p>
    </div>
    <footer className="site-footer"><a className="footer-wordmark" href="#home">KHAYLA.</a><p>© {new Date().getFullYear()} Khayla Jean Ignacio</p><a href="#home">Back to the beginning <Aperture size={16} /></a></footer>
  </section>
}

export function PortfolioContent({ projects, onProject }: { projects: Project[]; onProject: (project: Project) => void }) {
  return <main id="main" tabIndex={-1}><IntroductionScene /><AboutScene /><ExperienceScene /><SkillsScene /><GalleryScene projects={projects} onProject={onProject} /><ContactScene /></main>
}
