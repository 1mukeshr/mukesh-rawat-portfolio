import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import BrandLogo from './common/BrandLogo'
import { siteConfig } from '../data/config'
import { useColorMode } from '../context/ColorModeContext'
import { useScrolled } from '../hooks/useScrolled'

export default function Navbar() {
  const { mode, toggleColorMode } = useColorMode()
  const scrolled = useScrolled(8)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const dark = mode === 'dark'

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    return () => document.body.classList.remove('is-locked')
  }, [open])

  const go = (href) => {
    setOpen(false)
    if (location.pathname !== '/') {
      navigate(`/${href}`)
      return
    }
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container site-header-inner">
        <a
          className="brand-link"
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            go('#home')
          }}
        >
          <BrandLogo className="brand-logo-sm" title="" />
          <span className="header-role">{siteConfig.role}</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          {siteConfig.nav.map((item) => (
            <button key={item.href} className="nav-link" type="button" onClick={() => go(item.href)}>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            type="button"
            onClick={toggleColorMode}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <button className="btn btn-primary header-contact" type="button" onClick={() => go('#contact')}>
            Contact
          </button>
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <FiMenu />
          </button>
        </div>
      </div>

      <div className={`nav-drawer${open ? ' is-open' : ''}`}>
        <button className="nav-drawer-backdrop" type="button" aria-label="Close menu" onClick={() => setOpen(false)} />
        <div className="nav-drawer-panel">
          <div className="nav-drawer-head">
            <strong>Menu</strong>
            <button className="icon-btn" type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
              <FiX />
            </button>
          </div>
          <ul className="nav-drawer-list">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <button type="button" onClick={() => go(item.href)}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <button className="btn btn-primary" type="button" onClick={() => go('#contact')}>
            Contact
          </button>
        </div>
      </div>
    </header>
  )
}
