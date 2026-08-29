import { FiCpu, FiLayout, FiMonitor, FiClock } from 'react-icons/fi'
import SectionHeading from './common/SectionHeading'
import { aboutHighlights, aboutTech } from '../data/content'
import { siteConfig } from '../data/config'

const factIcons = [
  { icon: FiClock, tone: 'tone-ui' },
  { icon: FiLayout, tone: 'tone-react' },
  { icon: FiMonitor, tone: 'tone-mui' },
  { icon: FiCpu, tone: 'tone-ai' },
]

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-inner">
        <SectionHeading
          kicker="01 - Profile"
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
                  <strong>{siteConfig.name}</strong>
                  <span>{siteConfig.role}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-main">
            <p className="about-copy">
              I am a Frontend UI Developer with 5+ years of professional experience building modern,
              responsive and user-focused digital products. My expertise covers frontend development,
              UI implementation, responsive design, API integration, performance optimization and
              scalable web interfaces. I am also an AI and Cursor expert, using AI-assisted workflows
              to ship clean UI faster.
            </p>
            <ul className="about-facts">
              {aboutHighlights.map((item, index) => {
                const meta = factIcons[index]
                const Icon = meta.icon
                return (
                  <li className="about-fact" key={item.label}>
                    <span className={`icon-well ${meta.tone}`}>
                      <Icon aria-hidden />
                    </span>
                    <span>
                      <strong>{item.value}</strong>
                      {item.label}
                    </span>
                  </li>
                )
              })}
            </ul>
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
