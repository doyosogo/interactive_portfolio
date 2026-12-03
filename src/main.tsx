import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { artwork, publicAssetUrl } from './assets'
import { about, github, oonaIntroduction, profile, projects, skills, welcome } from './content'
import './styles.css'

type Art = (typeof artwork)[keyof typeof artwork]

function PixelArt({ art, decorative = false }: { art: Art; decorative?: boolean }) {
  return <img src={publicAssetUrl(art.path)} width={art.width} height={art.height} alt={decorative ? '' : art.alt} />
}

function ArtFigure({ art, label }: { art: Art; label: string }) {
  return (
    <figure>
      <PixelArt art={art} />
      <figcaption>{label}{art.placeholder && ' · Placeholder'}</figcaption>
    </figure>
  )
}

function Window({ title, children, className = '', project = false }: {
  title: string
  children: ReactNode
  className?: string
  project?: boolean
}) {
  return (
    <div className={`window ${className}`}>
      <div className="title-bar">
        <span className="window-icon" aria-hidden="true" />
        {project ? <h3>{title}</h3> : <span>{title}</span>}
        <span className="title-grip" aria-hidden="true" />
      </div>
      {children}
    </div>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="desktop-bar">
        <div className="bar-inner">
          <a className="brand" href="#welcome"><span className="screen-icon" aria-hidden="true" /> Victor’s pixel desktop</a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section id="welcome" aria-labelledby="welcome-heading">
          <Window title="Welcome" className="welcome-window">
            <div className="welcome-body">
              <div>
                <h1 id="welcome-heading">{welcome.heading}</h1>
                <p>{welcome.introduction}</p>
                <div className="actions">
                  <a className="button primary" href="#projects">View projects</a>
                  <a className="button" href="#about">About me</a>
                  <a className="button" href={github}>GitHub</a>
                </div>
              </div>
              <div className="frankie">
                <ArtFigure art={artwork.frankie} label="Frankie" />
              </div>
            </div>
          </Window>
        </section>

        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          <div className="project-grid">
            {projects.map(project => (
              <article key={project.id}>
                <Window title={project.name} className={project.id} project>
                  <ArtFigure art={artwork[project.id]} label="Project illustration" />
                  <div className="project-info">
                    <p>{project.description}</p>
                    <ul className="tags">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
                    <p className="status">Demo unavailable for this preview.</p>
                  </div>
                </Window>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <ul className="skills-grid">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        </section>

        <section id="about" aria-labelledby="about-heading">
          <h2 id="about-heading">About me</h2>
          <div className="about-grid">
            <Window title="Character" className="character-panel"><ArtFigure art={artwork.fullBody} label="Victor" /></Window>
            <Window title="Portrait" className="portrait-panel"><ArtFigure art={artwork.portrait} label="Victor" /></Window>
            <Window title="Profile" className="profile-panel"><ul>{profile.map(label => <li key={label}>{label}</li>)}</ul></Window>
            <Window title="My story" className="story-panel">
              <div className="story">{about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </Window>
            <Window title="Companion" className="companion-panel">
              <details>
                <summary>
                  <PixelArt art={artwork.oona} decorative />
                  <span><strong>Meet Oona</strong><small>Victor’s Ragdoll cat{artwork.oona.placeholder && ' · Placeholder art'}</small></span>
                </summary>
                <p>{oonaIntroduction}</p>
              </details>
            </Window>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <div className="contact-panel"><a className="button primary" href={github}>Victor on GitHub</a></div>
        </section>
      </main>
      <footer>Victor Godoy <span aria-hidden="true">/</span> Software developer</footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
