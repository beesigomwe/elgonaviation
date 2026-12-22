import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Industrial from './pages/Industrial.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const SITE_TITLE =
  'Aircraft Maintenance & Aviation Support | Elgon Aviation Services Limited'
const NOT_FOUND_TITLE = 'Page not found | Elgon Aviation Services Limited'
const PUBLIC_PATHS = new Set([
  '/',
  '/about',
  '/services',
  '/beyond-aviation',
  '/contact',
])

function normalizePath(pathname) {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1)
  }
  return pathname
}

function DocumentMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const isPublic = PUBLIC_PATHS.has(normalizePath(pathname))
    document.title = isPublic ? SITE_TITLE : NOT_FOUND_TITLE

    let robots = document.querySelector('meta[name="robots"]')
    if (isPublic) {
      robots?.remove()
      return
    }

    if (!robots) {
      robots = document.createElement('meta')
      robots.setAttribute('name', 'robots')
      document.head.appendChild(robots)
    }
    robots.setAttribute('content', 'noindex, nofollow')
  }, [pathname])

  return null
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <DocumentMeta />
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/beyond-aviation" element={<Industrial />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
