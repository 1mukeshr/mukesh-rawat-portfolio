import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { SiVercel } from 'react-icons/si'
import { FiArrowUpRight, FiLock } from 'react-icons/fi'
import SectionHeading from './common/SectionHeading'
import ProjectModal from './ProjectModal'
import { prettyUrl, projects } from '../data/projects'

function BrowserShot({ project }) {
  const liveUrl = project.url

  return (
    <div className="project-media">
      <div className="browser-bar">
        <span className="browser-dots">
          <i className="dot-red" />
          <i className="dot-yellow" />
          <i className="dot-green" />
        </span>
        {liveUrl ? (
          <a className="browser-url" href={liveUrl} target="_blank" rel="noreferrer">
            <FiLock />
            <span>{liveUrl}</span>
          </a>
        ) : (
          <span className="browser-url">
            <FiLock />
            <span>{project.displayUrl}</span>
          </span>
        )}
      </div>
      <div className="project-shot-window">
        <img
          className="project-shot"
          src={project.image}
          alt={`${project.name} full page screenshot`}
          loading="lazy"
          decoding="async"
        />
        <div className="project-shot-overlay">
          <p>{liveUrl || project.displayUrl}</p>
          {liveUrl ? (
            <a className="btn btn-primary" href={liveUrl} target="_blank" rel="noreferrer">
              Open URL
              <FiArrowUpRight />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState(null)

  return (
    <section className="section" id="projects">
      <div className="section-inner">
        <SectionHeading
          kicker="04 — Work"
          title="Featured Projects"
          subtitle="Selected live work with public repositories and deployed URLs."
        />

        <div className="project-grid">
          {projects.map((project) => {
            const liveUrl = project.url

            return (
              <article className="card card-hover project-card" key={project.id}>
                <BrowserShot project={project} />
                <div className="project-body">
                  <p className="project-cat">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="chip-row">
                    {project.tech.map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="project-urls">
                    {liveUrl ? (
                      <a className="project-url" href={liveUrl} target="_blank" rel="noreferrer">
                        <SiVercel aria-hidden />
                        <span>{prettyUrl(liveUrl)}</span>
                      </a>
                    ) : null}
                    {project.github ? (
                      <a className="project-url" href={project.github} target="_blank" rel="noreferrer">
                        <FaGithub aria-hidden />
                        <span>{prettyUrl(project.github)}</span>
                      </a>
                    ) : null}
                  </div>
                  <div className="project-actions">
                    <button className="btn btn-primary" type="button" onClick={() => setActive(project)}>
                      View Project
                    </button>
                    {liveUrl ? (
                      <a className="btn btn-ghost" href={liveUrl} target="_blank" rel="noreferrer">
                        Vercel
                        <FiArrowUpRight />
                      </a>
                    ) : null}
                    {project.github ? (
                      <a className="btn btn-ghost" href={project.github} target="_blank" rel="noreferrer">
                        <FaGithub />
                        GitHub
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <ProjectModal project={active} open={Boolean(active)} onClose={() => setActive(null)} />
    </section>
  )
}
