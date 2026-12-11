import { artwork, portfolioPdfUrl } from './assets'
import { about, github, oonaIntroduction, profile, welcome } from './content'
import { ProjectSections } from './ProjectSections'
import { ArtFigure, PixelArt, Window } from './windows'

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="desktop-bar">
        <div className="bar-inner">
          <a className="brand" href="#welcome"><span className="screen-icon" aria-hidden="true" /> Victor’s pixel desktop</a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#tools">Tools</a>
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

        <ProjectSections />

        <section id="about" aria-labelledby="about-heading">
          <h2 id="about-heading">About me</h2>
          <div className="about-grid">
            <Window title="Character" className="character-panel"><ArtFigure art={artwork.fullBody} label="Victor Godoy" /></Window>
            <Window title="Portrait" className="portrait-panel"><ArtFigure art={artwork.portrait} label="Victor Godoy" /></Window>
            <Window title="Profile" className="profile-panel"><ul>{profile.map(label => <li key={label}>{label}</li>)}</ul></Window>
            <Window title="My story" className="story-panel">
              <div className="story">{about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </Window>
            <Window title="Companion" className="companion-panel">
              <details>
                <summary>
                  <span className="companion-summary">
                    <PixelArt art={artwork.oona} decorative />
                    <span><strong>Meet Oona</strong><small>Victor’s Ragdoll cat</small></span>
                  </span>
                </summary>
                <p>{oonaIntroduction}</p>
              </details>
            </Window>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <div className="contact-panel">
            <a className="button primary" href={github}>Victor on GitHub</a>
            <a className="button" href={portfolioPdfUrl} download>Download portfolio PDF</a>
          </div>
        </section>
      </main>
      <footer>Victor Godoy <span aria-hidden="true">/</span> Software developer</footer>
    </>
  )
}
