import { useState, useEffect } from 'react'
import { NAV_LINKS } from '../data'

export default function Navbar({ activeNav }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While the menu is open: lock page scroll, close on Esc or on a wider screen
  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 769px)')
    const close = () => setMenuOpen(false)
    const onKey = (e) => e.key === 'Escape' && close()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', close)
    }
  }, [menuOpen])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const goHome = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="/" className="nav-logo" onClick={goHome}>
          sundari<span>.dev</span>
        </a>

        <div className="nav-links">
          {NAV_LINKS.map(link => (
            <button key={link} onClick={() => scrollTo(link)}
              className={`nav-btn${activeNav === link ? ' active' : ''}`}>
              {link}
            </button>
          ))}
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(true)}
          aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-menu">
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>

    {/* Outside <nav>: its backdrop-filter would trap position: fixed children */}
    <div className={`menu-overlay${menuOpen ? ' open' : ''}`}
      onClick={() => setMenuOpen(false)} />

    <aside id="mobile-menu" className={`mobile-menu${menuOpen ? ' open' : ''}`}>
      <button className="menu-close" onClick={() => setMenuOpen(false)}
        aria-label="Close menu">
        ✕
      </button>
      {NAV_LINKS.map(link => (
        <button key={link} onClick={() => scrollTo(link)}
          className={`mobile-btn${activeNav === link ? ' active' : ''}`}>
          {link}
        </button>
      ))}
    </aside>
    </>
  )
}