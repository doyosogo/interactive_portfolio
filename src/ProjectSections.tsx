import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { artwork, publicAssetUrl } from './assets'
import { projectHash, projects, skills, type Project, type SkillId } from './projects'
import { ArtFigure, Window } from './windows'
import { ProjectDemo } from './demos/ProjectDemo'
import { ToolsCatalogue } from './ToolsCatalogue'

const skillIds = Object.keys(skills) as SkillId[]
const projectFromLocation = () => projects.find(project => projectHash(project) === window.location.hash)

export function ProjectSections() {
  const [activeSkill, setActiveSkill] = useState<SkillId | null>(null)
  const [activeProject, setActiveProject] = useState(projectFromLocation)
  const dialog = useRef<HTMLDialogElement>(null)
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
    const syncProject = () => setActiveProject(projectFromLocation())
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

    if (activeProject) {
      const entry = window.history.state
      openerId.current = entry?.portfolioProject === projectHash(activeProject) ? entry.openerId : undefined
      if (!modal.open) modal.showModal()
      if (scrollArea.current) scrollArea.current.scrollTop = 0
      closeButton.current?.focus()
    } else if (modal.open) {
      modal.close()
      const trigger = openerId.current ? document.getElementById(openerId.current) : null
      const fallback = previousProject.current
        ? document.querySelector<HTMLAnchorElement>(`#projects a[href="${projectHash(previousProject.current)}"]`)
        : null
      const target = trigger ?? fallback ?? projectsHeading.current
      // Fragment traversal can reset focus after popstate. Restore it after that step.
      requestAnimationFrame(() => {
        if (!modal.open && target?.isConnected) target.focus({ preventScroll: target === trigger })
      })
      openerId.current = undefined
    }
    previousProject.current = activeProject
  }, [activeProject])

  function openProject(event: MouseEvent<HTMLAnchorElement>, project: Project) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    // Only entries created here have a known portfolio page immediately behind them.
    const hash = projectHash(project)
    window.history.pushState({ portfolioProject: hash, openerId: event.currentTarget.id }, '', hash)
    setActiveProject(project)
  }

  function closeProject() {
    if (window.history.state?.portfolioProject === window.location.hash) {
      window.history.back()
    } else {
      window.history.replaceState(window.history.state, '', '#projects')
      setActiveProject(undefined)
    }
  }

  function clearSkill() {
    setActiveSkill(null)
    allSkillsButton.current?.focus()
  }

  function renderProjectCard(project: Project) {
    return (
      <article key={project.id}>
        <Window title={project.name} className={project.id} heading={project.additional ? 'h4' : 'h3'}>
          <ArtFigure art={artwork[project.id]} label="Project illustration" />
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
      <section id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading" ref={projectsHeading} tabIndex={-1}>Projects</h2>
        {activeSkill && <p className="filter-summary">Showing projects for {skills[activeSkill]}.</p>}
        {featuredProjects.length > 0 && <div className="project-grid">{featuredProjects.map(renderProjectCard)}</div>}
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
        aria-labelledby="case-study-title"
        ref={dialog}
        onCancel={event => {
          event.preventDefault()
          closeProject()
        }}
      >
        {activeProject && (
          <>
            <div className="title-bar">
              <span className="window-icon" aria-hidden="true" />
              <h2 id="case-study-title">{activeProject.name}</h2>
              <button type="button" className="button dialog-close" ref={closeButton} onClick={closeProject}>Close</button>
            </div>
            <div className="case-study-content" ref={scrollArea} tabIndex={0} role="region" aria-label="Case study content">
              <section aria-labelledby="case-overview">
                <h3 id="case-overview">Overview</h3>
                <p>{activeProject.overview}</p>
                {activeProject.contribution && <p className="project-contribution"><strong>My contribution</strong> {activeProject.contribution}</p>}
                <p className="status">{activeProject.status}</p>
                <ul className="tags">{activeProject.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
                {activeProject.demo && <ProjectDemo key={activeProject.id} id={activeProject.demo} />}
              </section>
              <section aria-labelledby="case-functionality">
                <h3 id="case-functionality">Functionality</h3>
                <ul>{activeProject.functionality.map(item => <li key={item}>{item}</li>)}</ul>
              </section>
              <section aria-labelledby="case-engineering">
                <h3 id="case-engineering">Engineering</h3>
                <ul>{activeProject.engineering.map(item => <li key={item}>{item}</li>)}</ul>
              </section>
              <section aria-labelledby="case-gallery">
                <h3 id="case-gallery">Gallery</h3>
                <p>{activeProject.galleryContext}</p>
                {activeProject.screenshots.length ? (
                  <div className="case-gallery">
                    {activeProject.screenshots.map(shot => (
                      <figure key={shot.path}>
                        <img src={publicAssetUrl(shot.path)} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" decoding="async" />
                        <figcaption>{shot.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                ) : <ArtFigure art={artwork[activeProject.id]} label="Project illustration" />}
              </section>
              <section aria-labelledby="case-source">
                <h3 id="case-source">Source</h3>
                <a className="button" href={activeProject.source}>{activeProject.name} on GitHub</a>
              </section>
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
