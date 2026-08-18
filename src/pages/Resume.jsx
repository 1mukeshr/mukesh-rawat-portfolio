import { Link } from 'react-router-dom'
import { siteConfig } from '../data/config'
import { experience } from '../data/experience'
import { skillCategories } from '../data/skills'
import { projects } from '../data/projects'
import { aboutTech } from '../data/content'

export default function Resume() {
  return (
    <main className="resume-page" id="main">
      <div className="section-inner">
        <div className="resume-actions">
          <Link className="btn btn-ghost" to="/">
            Back to portfolio
          </Link>
          <button className="btn btn-primary" type="button" onClick={() => window.print()}>
            Print / Save as PDF
          </button>
        </div>

        <h1>{siteConfig.name}</h1>
        <p className="resume-role">{siteConfig.role}</p>
        <p className="resume-lead">
          Frontend UI Developer with 5+ years of experience creating responsive websites, web
          applications, dashboards and mobile experiences using modern frontend technologies.
          AI and Cursor expert for AI-assisted frontend delivery.
        </p>

        <section className="resume-block">
          <h2>Experience</h2>
          {experience.map((item) => (
            <article className="resume-job" key={item.id}>
              <strong>{item.company}</strong>
              <span>{item.role}</span>
              <p>{item.summary}</p>
              <div className="chip-row">
                {item.tags.map((tag) => (
                  <span className="chip" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="resume-block">
          <h2>Skills</h2>
          <div className="chip-row">
            {aboutTech.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="resume-block">
          <h2>Selected work</h2>
          {projects.map((project) => (
            <article className="resume-job" key={project.id}>
              <strong>{project.name}</strong>
              <span>{project.category}</span>
              {project.url ? (
                <p>
                  <a href={project.url}>{project.url}</a>
                </p>
              ) : null}
              {project.github ? (
                <p>
                  <a href={project.github}>{project.github}</a>
                </p>
              ) : null}
            </article>
          ))}
        </section>

        <section className="resume-block">
          <h2>Technology categories</h2>
          <p className="resume-lead">{skillCategories.map((category) => category.label).join(' · ')}</p>
        </section>
      </div>
    </main>
  )
}
