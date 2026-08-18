import SectionHeading from './common/SectionHeading'
import { aboutHighlights, aboutTech } from '../data/content'
import { siteConfig } from '../data/config'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-inner">
        <SectionHeading
          kicker="01 — Profile"
          title="About"
          subtitle="Frontend UI development with a focus on clean interfaces, AI and Cursor workflows, responsive layouts and production-ready delivery."
        />

        <div className="about-grid">
          <div className="about-photo-wrap">
            <div className="about-photo-offset" />
            <div className="about-photo-ring brand-fill">
              <div className="about-photo">
                <img src={siteConfig.photo} alt={`${siteConfig.name}, ${siteConfig.role}`} />
                <div className="about-photo-fade" />
                <div className="about-photo-line" />
                <div className="about-photo-meta">
                  <span className="chip-status">{siteConfig.availability}</span>
                  <strong>{siteConfig.name}</strong>
                  <span>{siteConfig.role}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="about-copy">
              I am a Frontend UI Developer with 5+ years of professional experience building modern,
              responsive and user-focused digital products. My expertise covers frontend development,
              UI implementation, responsive design, API integration, performance optimization and
              scalable web interfaces. I am also an AI and Cursor expert, using AI-assisted workflows
              to ship clean UI faster.
            </p>
            <div className="about-highlights">
              {aboutHighlights.map((item) => (
                <article className="card card-hover about-highlight" key={item.label}>
                  <strong className="gradient-text">{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
            <div className="chip-row">
              {aboutTech.map((item) => (
                <span className="chip chip-soft" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
