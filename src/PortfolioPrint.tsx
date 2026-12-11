import type { ReactNode } from 'react'
import { portfolioPdfUrl, publicAssetUrl } from './assets'
import { about, github, livePortfolio, welcome } from './content'
import { projectHash, projects, skills, type Project, type ProjectId } from './projects'
import { toolCategories, tools, type ToolCategory } from './tools'
import { rostarooLogo, rostarooPreview } from './rostarooCaptures'
import './portfolio-print.css'

const representativeImage = {
  pawtel: 'assets/projects/pawtel-host-dashboard.png',
  rostaroo: rostarooPreview.path,
  anivue: 'assets/projects/anivue-my-list.webp',
  gymquest: 'assets/projects/gymquest-create.webp',
} satisfies Partial<Record<ProjectId, string>>

type PrintProject = Project & { id: keyof typeof representativeImage }

const selectedTools = ['react', 'react-router', 'tailwind', 'fastapi', 'postgresql', 'sqlalchemy',
  'alembic', 'docker', 'github-actions', 'git', 'vite', 'npm', 'pytest', 'vitest', 'playwright',
  'figma', 'mermaid', 'drawio']

function Sheet({ chapter, children }: { chapter: string; children: ReactNode }) {
  return (
    <section className="pdf-sheet" aria-label={chapter}>
      <header className="pdf-running-head"><span>Victor Godoy</span><span>{chapter}</span></header>
      {children}
      <footer className="pdf-running-foot">
        <a href={livePortfolio}>{livePortfolio.replace(/^https:\/\//, '')}</a>
        <span>Selected work</span>
      </footer>
    </section>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="pdf-links">
      <a href={project.source} aria-label={`${project.name} source on GitHub`}>Source on GitHub</a>
      <a href={livePortfolio + projectHash(project)}>{project.id === 'rostaroo' ? 'Case study and roster demo' : project.demo ? 'Try demo in case study' : 'Read case study'}</a>
      {project.showcase && <a href={project.showcase.url}>{project.showcase.label ?? 'Frontend showcase'}</a>}
    </div>
  )
}

function ProjectImage({ project }: { project: PrintProject }) {
  const shot = project.screenshots.find(image => image.path === representativeImage[project.id])
  if (!shot) throw new Error(`No print screenshot for ${project.name}`)
  return (
    <figure className="pdf-project-image">
      <img src={publicAssetUrl(shot.path)} width={shot.width} height={shot.height} alt={shot.alt} />
      <figcaption><strong>{shot.caption}.</strong> {project.galleryContext}</figcaption>
    </figure>
  )
}

export function PortfolioPrint() {
  const printProjects = projects.filter((project): project is PrintProject => Object.hasOwn(representativeImage, project.id))
  const featured = printProjects.filter(project => !project.additional)
  const additional = printProjects.filter(project => project.additional)

  return (
    <main className="pdf-document">
      <nav className="pdf-toolbar" aria-label="Portfolio print actions">
        <a href={import.meta.env.BASE_URL}>Back to the portfolio</a>
        <a href={portfolioPdfUrl} download>Download portfolio PDF</a>
        <button type="button" onClick={() => window.print()}>Print</button>
      </nav>

      <Sheet chapter="Software development portfolio">
        <div className="pdf-cover">
          <h1>Victor Godoy</h1>
          <p className="pdf-subtitle">Software developer · Adelaide, Australia</p>
          <p className="pdf-intro">{welcome.introduction}</p>
          <p>{about[1]}</p>
          <div className="pdf-links">
            <a href={livePortfolio}>Interactive website</a>
            <a href={github}>GitHub profile · @doyosogo</a>
          </div>
        </div>
        <div className="pdf-overview">
          <h2>Core skills</h2>
          <p>{Object.values(skills).join(' · ')}</p>
          <h2>Selected tools</h2>
          <dl className="pdf-tools">
            {(Object.keys(toolCategories) as ToolCategory[]).map(category => {
              const entries = tools.filter(tool => tool.category === category && selectedTools.includes(tool.id))
              return entries.length > 0 && (
                <div key={category}>
                  <dt>{toolCategories[category]}</dt>
                  <dd>{entries.map(tool => tool.name).join(' · ')}</dd>
                </div>
              )
            })}
          </dl>
          <h2>Projects in this portfolio</h2>
          <ul className="pdf-project-index">
            {printProjects.map(project => (
              <li key={project.id}>
                <a href={livePortfolio + projectHash(project)}>{project.name}</a>
                <p>{project.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Sheet>

      {featured.map(project => (
        <Sheet key={project.id} chapter="Featured project">
          <div className="pdf-project-heading">
            <div>
              <h2 className="pdf-project-title">{project.name}</h2>
              <p className="pdf-lead">{project.description}</p>
            </div>
            {project.id === 'rostaroo' && (
              <img className="pdf-project-logo" src={publicAssetUrl(rostarooLogo.path)}
                width={rostarooLogo.width} height={rostarooLogo.height} alt="Rostaroo logo" />
            )}
          </div>
          {project.id === 'rostaroo' && <p className="pdf-project-status">{project.status}</p>}
          <p className="pdf-stack">{project.stack.join(' · ')}</p>
          <ProjectLinks project={project} />
          <ProjectImage project={project} />
          <div className="pdf-project-notes">
            <section>
              <h3>My contribution</h3>
              <p>{project.overview}</p>
            </section>
            <section>
              <h3>Engineering highlight</h3>
              <p>{project.printEngineering ?? project.engineering[0]}</p>
            </section>
          </div>
        </Sheet>
      ))}

      <Sheet chapter="Additional work">
        <h2 className="pdf-project-title">Additional projects</h2>
        {additional.map(project => (
          <article className="pdf-additional" key={project.id}>
            <div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <p className="pdf-stack">{project.stack.join(' · ')}</p>
              <p>{project.contribution}</p>
              <ProjectLinks project={project} />
            </div>
            <ProjectImage project={project} />
          </article>
        ))}
        <section className="pdf-next">
          <h3>Explore the interactive portfolio</h3>
          <p>Open the case studies for more screenshots and simplified browser demos with fictional data. The Rostaroo demo covers drafting and first publication.</p>
          <a href={livePortfolio}>Open the portfolio website</a>
        </section>
      </Sheet>
    </main>
  )
}
