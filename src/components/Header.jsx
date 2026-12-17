import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'
import Icon from './Icon.jsx'
import { company } from '../data/content.js'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Aviation Services' },
  { to: '/beyond-aviation', label: 'Beyond Aviation' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-aog">
            <Icon name="clock" size={16} /> 24/7 AOG support
          </span>
          <div className="topbar-contacts">
            <a href={company.phoneHref}>
              <Icon name="phone" size={16} /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`}>
              <Icon name="mail" size={16} /> {company.email}
            </a>
          </div>
        </div>
      </div>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label={`${company.name}, home`}>
            <img src={logo} alt={company.name} />
          </Link>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
          <nav id="site-nav" className={`site-nav ${open ? 'is-open' : ''}`}>
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary nav-cta">
              Request a quote
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}
