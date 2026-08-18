import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi'
import { useLocation, useNavigate } from 'react-router-dom'
import BrandLogo from './common/BrandLogo'
import { siteConfig } from '../data/config'
import { contactLinks } from '../data/socials'

export default function Footer() {
  const navigate = useNavigate()
  const location = useLocation()
  const copy = siteConfig.footer
  const year = new Date().getFullYear()

  const go = (href) => {
    if (location.pathname !== '/') {
      navigate(`/${href}`)
      return
    }
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="section-inner">
        <div className="footer-board">
          <div className="footer-brand-block">
            <div className="footer-brand">
              <BrandLogo className="brand-logo-md" title="" />
              <span>{siteConfig.role}</span>
            </div>
            <p className="footer-blurb">{copy.blurb}</p>
            <p className="footer-available">
              <span className="dot-live" />
              {siteConfig.availability}
            </p>
            <div className="footer-actions">
              <button className="btn btn-primary" type="button" onClick={() => go('#contact')}>
                {copy.ctaLabel}
                <FiArrowUpRight />
              </button>
              <a className="btn btn-ghost" href={siteConfig.resumeUrl}>
                {copy.resumeLabel}
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label={copy.exploreTitle}>
            <h3>{copy.exploreTitle}</h3>
            <ul className="footer-links">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <button type="button" onClick={() => go(item.href)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3>{copy.contactTitle}</h3>
            <ul className="footer-links">
              {contactLinks.map((item) => {
                const Icon = item.icon
                const external = item.href.startsWith('http')

                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer' : undefined}
                    >
                      <span className={item.tone}>
                        <Icon aria-hidden />
                      </span>
                      {item.value}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="footer-bar">
          <p className="footer-copy">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <button className="footer-top" type="button" onClick={toTop}>
            {copy.topLabel}
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}
