import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { artwork, publicAssetUrl } from './assets'
import { projectHash, projects, skills, type Project, type SkillId } from './projects'
import { ArtFigure, Window } from './windows'
import { ProjectDemo } from './demos/ProjectDemo'
import { ToolsCatalogue } from './ToolsCatalogue'
import { ProjectWindowControls } from './ProjectWindowControls'
import { RostarooGallery, RostarooPreview } from './RostarooGallery'
import { useWindowMovement } from './useWindowMovement'

const skillIds = Object.keys(skills) as SkillId[]
const projectFromLocation = () => projects.find(project => projectHash(project) === window.location.hash)
const projectArtwork: Partial<Record<Project['id'], (typeof artwork)[keyof typeof artwork]>> = artwork

function ProjectIllustration({ id }: { id: Project['id'] }) {
  const art = projectArtwork[id]
  return art ? <ArtFigure art={art} label="Project illustration" /> : null
}

type ProjectWindow = { visibility: 'closed' } | { visibility: 'open' | 'minimised'; project: Project }
const closedWindow = { visibility: 'closed' } as const

function windowFromLocation(): ProjectWindow {
  const project = projectFromLocation()
  return project ? { visibility: 'open', project } : closedWindow
}

export function ProjectSections() {
  const [activeSkill, setActiveSkill] = useState<SkillId | null>(null)
  const [projectWindow, setProjectWindow] = useState(windowFromLocation)
  const visibility = projectWindow.visibility
  const activeProject = projectWindow.visibility !== 'closed' ? projectWindow.project : undefined
  const dialog = useRef<HTMLDialogElement>(null)
  const minimiseButton = useRef<HTMLButtonElement>(null)
  const restoreButton = useRef<HTMLButtonElement>(null)
  const previousVisibility = useRef<ProjectWindow['visibility']>('closed')
  const savedScroll = useRef(0)
  const closingFromTaskbar = useRef(false)
  const galleryExit = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const scrollArea = useRef<HTMLDivElement>(null)
  const projectsHeading = useRef<HTMLHeadingElement>(null)
  const allSkillsButton = useRef<HTMLButtonElement>(null)
  const openerId = useRef<string | undefined>(undefined)
  const previousProject = useRef<Project | undefined>(undefined)
  const visibleProjects = activeSkill ? projects.filter(project => project.evidence[activeSkill]) : projects

  const featuredProjects = visibleProjects.filter(project => !project.additional)
  const additionalProjects = visibleProjects.filter(project => project.additional)

  useEffect(() => {
    const syncProject = () => setProjectWindow(windowFromLocation())
    window.addEventListener('popstate', syncProject)
    window.addEventListener('hashchange', syncProject)
    return () => {
      window.removeEventListener('popstate', syncProject)
      window.removeEventListener('hashchange', syncProject)
    }
  }, [])

  useLayoutEffect(() => {
    const modal = dialog.current
    if (!modal) return

    const formerProject = previousProject.current
    const formerVisibility = previousVisibility.current
    const sameProject = formerProject === activeProject
    if (activeProject && visibility === 'open') {
      const entry = window.history.state
      openerId.current = entry?.portfolioProject === projectHash(activeProject) ? entry.openerId : undefined
      if (!modal.open) modal.showModal()
      const restoring = sameProject && formerVisibility === 'minimised'
      if (scrollArea.current) scrollArea.current.scrollTop = restoring ? savedScroll.current : 0
      const target = restoring ? minimiseButton.current : closeButton.current
      target?.focus({ preventScroll: true })
    } else if (visibility === 'minimised') {
      savedScroll.current = scrollArea.current?.scrollTop ?? 0
      modal.close()
      restoreButton.current?.focus()
    } else if (formerProject) {
      if (modal.open) modal.close()
      const restoreFocus = formerVisibility === 'open' || closingFromTaskbar.current
      closingFromTaskbar.current = false
      if (restoreFocus) {
        const trigger = openerId.current ? document.getElementById(openerId.current) : null
        const target = trigger
          ?? document.getElementById(`card-project-${formerProject.id}`)
          ?? projectsHeading.current
        // Let native fragment traversal finish restoring the document's focus first.
        window.setTimeout(() => {
          if (!modal.open && target?.isConnected) target.focus({ preventScroll: target === trigger && formerVisibility === 'open' })
        }, 0)
      }
      openerId.current = undefined
    }
    previousProject.current = activeProject
    previousVisibility.current = visibility
  }, [activeProject, visibility])

  const movement = useWindowMovement(dialog, activeProject?.id, visibility === 'open')

  function openProject(event: MouseEvent<HTMLAnchorElement>, project: Project) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    if (visibility === 'minimised' && activeProject === project) {
      setProjectWindow({ visibility: 'open', project })
      return
    }
    closingFromTaskbar.current = false
    // Only entries created here have a known portfolio page immediately behind them.
    const hash = projectHash(project)
    window.history.pushState({ portfolioProject: hash, openerId: event.currentTarget.id }, '', hash)
    setProjectWindow({ visibility: 'open', project })
  }

  function closeProject() {
    closingFromTaskbar.current = visibility === 'minimised'
    if (window.history.state?.portfolioProject === window.location.hash) {
      window.history.back()
    } else {
      window.history.replaceState(window.history.state, '', '#projects')
      setProjectWindow(closedWindow)
    }
  }

  function clearSkill() {
    setActiveSkill(null)
    allSkillsButton.current?.focus()
  }

  function renderProjectCard(project: Project) {
    const [screenshot] = project.screenshots
    const { cardLogo, mobileScreenshot } = project

    return (
      <article className="project-card" key={project.id}>
        <Window title={project.name} className={project.id} heading={project.additional ? 'h4' : 'h3'}>
          {screenshot ? (
            <figure className="project-showcase">
              <picture className="project-shot">
                {mobileScreenshot && (
                  <source media="(max-width: 480px)" srcSet={publicAssetUrl(mobileScreenshot.path)}
                    width={mobileScreenshot.width} height={mobileScreenshot.height} />
                )}
                <img src={publicAssetUrl(screenshot.path)} width={screenshot.width} height={screenshot.height}
                  alt={screenshot.alt} loading="lazy" decoding="async" />
              </picture>
              <figcaption>
                {cardLogo && (
                  <img className="project-mark" src={publicAssetUrl(cardLogo.path)} width={cardLogo.width}
                    height={cardLogo.height} alt="" loading="lazy" />
                )}
                <span>{screenshot.caption}</span>
              </figcaption>
            </figure>
          ) : (
            <div className="project-showcase">
              <ProjectIllustration id={project.id} />
            </div>
          )}
          <div className="project-info">
            <p>{project.description}</p>
            <ul className="tags">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <p className="status">{project.status}</p>
            <a id={`card-project-${project.id}`} className="button case-study-link" href={projectHash(project)} onClick={event => openProject(event, project)}>
              Explore {project.name}
            </a>
          </div>
        </Window>
      </article>
    )
  }

  return (
    <>
      {visibility === 'minimised' && activeProject && (
        <aside className="window project-taskbar" aria-label="Project taskbar">
          <span className="taskbar-label"><strong>{activeProject.name}</strong> · Minimised</span>
          <div className="window-actions">
            <button type="button" className="button primary" ref={restoreButton}
              onClick={() => setProjectWindow({ visibility: 'open', project: activeProject })}>Restore</button>
            <button type="button" className="button" onClick={closeProject}>Close</button>
          </div>
        </aside>
      )}
      <section id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading" ref={projectsHeading} tabIndex={-1}>Projects</h2>
        {activeSkill && <p className="filter-summary">Showing projects for {skills[activeSkill]}.</p>}
        {featuredProjects.length > 0 && <div className="project-grid featured-project-grid">{featuredProjects.map(renderProjectCard)}</div>}
        {additionalProjects.length > 0 && (
          <section className="additional-projects" aria-labelledby="additional-projects-heading">
            <h3 id="additional-projects-heading">Additional projects</h3>
            <div className="project-grid">{additionalProjects.map(renderProjectCard)}</div>
          </section>
        )}
      </section>

      <section id="skills" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Skills</h2>
        <p className="filter-summary">Select a skill to see where I’ve used it.</p>
        <ul className="skills-grid">
          <li><button type="button" className="button" ref={allSkillsButton} aria-pressed={!activeSkill} onClick={clearSkill}>All projects</button></li>
          {skillIds.map(id => (
            <li key={id}>
              <button type="button" className="button" aria-pressed={activeSkill === id} onClick={() => setActiveSkill(id)}>
                {skills[id]}
              </button>
            </li>
          ))}
        </ul>
        <div aria-live="polite" aria-atomic="true">
          {activeSkill && (
            <div className="window skill-evidence">
              <h3>{skills[activeSkill]} in practice</h3>
              <ul>
                {visibleProjects.map(project => (
                  <li key={project.id}>
                    <a id={`skill-${activeSkill}-project-${project.id}`} href={projectHash(project)} onClick={event => openProject(event, project)}>{project.name} case study</a>
                    <p>{project.evidence[activeSkill]}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <ToolsCatalogue onOpenProject={openProject} />

      <dialog
        className={`window project-dialog ${activeProject?.id ?? ''}`}
        data-visibility={visibility}
        aria-labelledby="case-study-title"
        ref={dialog}
        onCancel={event => {
          event.preventDefault()
          if (galleryExit.current) galleryExit.current.click()
          else closeProject()
        }}
      >
        {activeProject && (
          <>
            <ProjectWindowControls
              key={activeProject.id}
              name={activeProject.name}
              closeButton={closeButton}
              minimiseButton={minimiseButton}
              onClose={closeProject}
              onMinimise={() => setProjectWindow({ visibility: 'minimised', project: activeProject })}
              movement={movement}
            />
            <div className="case-study-content" ref={scrollArea} tabIndex={0} role="region" aria-label="Case study content">
              <section aria-labelledby="case-overview">
                {activeProject.id === 'rostaroo' ? (
                  <>
                    <h3 id="case-overview">{activeProject.headline}</h3>
                    <RostarooPreview />
                  </>
                ) : <h3 id="case-overview">Overview</h3>}
                <p>{activeProject.overview}</p>
                {activeProject.contribution && <p className="project-contribution"><strong>My contribution</strong> {activeProject.contribution}</p>}
                <p className="status">{activeProject.status}</p>
                <ul className="tags">{activeProject.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
                <div className={activeProject.id === 'rostaroo' ? 'rostaroo-actions' : undefined}>
                  {activeProject.id === 'rostaroo' && <a className="button" href={activeProject.source}>Rostaroo on GitHub</a>}
                  {activeProject.demo && <ProjectDemo key={activeProject.id} id={activeProject.demo} />}
                </div>
              </section>
              <section aria-labelledby="case-functionality">
                <h3 id="case-functionality">Functionality</h3>
                <ul>{activeProject.functionality.map(item => <li key={item}>{item}</li>)}</ul>
              </section>
              <section aria-labelledby="case-engineering">
                <h3 id="case-engineering">Engineering</h3>
                <ul>{activeProject.engineering.map(item => <li key={item}>{item}</li>)}</ul>
                {activeProject.validation && <p><strong>Validation.</strong> {activeProject.validation}</p>}
              </section>
              <section aria-labelledby="case-gallery">
                <h3 id="case-gallery">Gallery</h3>
                <p>{activeProject.galleryContext}</p>
                {activeProject.id === 'rostaroo' ? <RostarooGallery exitButton={galleryExit} /> : activeProject.screenshots.length ? (
                  <div className="case-gallery">
                    {activeProject.screenshots.map(shot => (
                      <figure key={shot.path}>
                        <img src={publicAssetUrl(shot.path)} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" decoding="async" />
                        <figcaption>{shot.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                ) : <ProjectIllustration id={activeProject.id} />}
              </section>
              {activeProject.id !== 'rostaroo' && <section aria-labelledby="case-source">
                <h3 id="case-source">Source</h3>
                <a className="button" href={activeProject.source}>{activeProject.name} on GitHub</a>
              </section>}
              {activeProject.showcase && (
                <section aria-labelledby="case-showcase">
                  <h3 id="case-showcase">{activeProject.showcase.label ?? 'Frontend showcase'}</h3>
                  <p>{activeProject.showcase.description}</p>
                  <a className="button primary" href={activeProject.showcase.url}>Open {activeProject.name} {activeProject.showcase.label?.toLowerCase() ?? 'showcase'}</a>
                </section>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
