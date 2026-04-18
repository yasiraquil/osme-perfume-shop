import { useState, useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Shop',        href: '/shop' },
  { label: 'Collections', href: '/collections' },
  { label: 'Journal',     href: '/journal' },
  { label: 'Atelier',     href: '/atelier' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden]     = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > lastY.current && y > 80)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar${hidden ? ' navbar--hidden' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="navbar__inner container">
        {/* Left nav */}
        <nav className="navbar__left" aria-label="Primary">
          {NAV_LINKS.map(l => (
            <NavLink key={l.href} to={l.href} className="navbar__link">{l.label}</NavLink>
          ))}
        </nav>

        {/* Mobile burger */}
        <button
          className="navbar__burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span /><span /><span />
        </button>

        {/* Wordmark */}
        <Link to="/" className="navbar__wordmark" aria-label="Osmé – home">
          O&nbsp;S&nbsp;M&nbsp;É
        </Link>

        {/* Right utilities */}
        <div className="navbar__right">
          <button className="navbar__icon" aria-label="Search">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></svg>
          </button>
          <button className="navbar__icon" aria-label="Account">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
          </button>
          <button className="navbar__icon" aria-label="Bag (0 items)">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="navbar__drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
          {NAV_LINKS.map(l => (
            <NavLink key={l.href} to={l.href} className="navbar__drawer-link" onClick={() => setMenuOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
