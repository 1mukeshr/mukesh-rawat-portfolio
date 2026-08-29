import { FiArrowUp } from 'react-icons/fi'
import { useLocation, useNavigate } from 'react-router-dom'
import BrandLogo from './common/BrandLogo'
import { siteConfig } from '../data/config'
import { socialLinks } from '../data/socials'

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
        <div className="footer-top-row">
          <div className="footer-identity">
            <BrandLogo className="brand-logo-md" title="" />
            <p className="footer-role">{siteConfig.role}</p>
            <p className="footer-blurb">{copy.blurb}</p>
          </div>

          <div className="footer-side">
            <a className="btn btn-ghost" href={siteConfig.resumeUrl}>
              {copy.resumeLabel}
            </a>
            <div className="footer-socials">
              {socialLinks.map((item) => {
                const Icon = item.icon
                const external = item.href.startsWith('http')
                return (
                  <a
                    key={item.label}
                    className={`icon-btn ${item.tone}`}
                    href={item.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    aria-label={item.label}
                  >
                    <Icon />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <nav className="footer-nav" aria-label={copy.exploreTitle}>
          {siteConfig.nav.map((item) => (
            <button key={item.href} type="button" onClick={() => go(item.href)}>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="footer-bar">
          <p className="footer-copy">
            © {year} {siteConfig.name}
          </p>
          <button className="icon-btn footer-top" type="button" onClick={toTop} aria-label={copy.topLabel}>
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}
