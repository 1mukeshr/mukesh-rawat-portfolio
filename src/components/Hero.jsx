import { FiArrowUpRight, FiFileText } from 'react-icons/fi'
import { siteConfig } from '../data/config'
import { socialLinks } from '../data/socials'
import HeroVisual from './HeroVisual'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-available">
              <span className="dot-live" />
              {siteConfig.availability}
            </p>
            <h1>{siteConfig.name}</h1>
            <p className="hero-role">{siteConfig.role}</p>
            <p className="hero-lead">
              5+ years of experience building responsive websites, web applications, dashboards
              and mobile interfaces. AI and Cursor expert for faster, production-ready frontend work.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" type="button" onClick={() => scrollTo('projects')}>
                View work
                <FiArrowUpRight />
              </button>
              <a className="btn btn-ghost btn-lg" href={siteConfig.resumeUrl}>
                <FiFileText />
                Resume
              </a>
            </div>
            <div className="hero-socials">
              {socialLinks.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    className={`icon-btn ${item.tone}`}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={item.label}
                  >
                    <Icon />
                  </a>
                )
              })}
            </div>
          </div>
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
