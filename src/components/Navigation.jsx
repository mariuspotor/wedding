import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { id: 'details', label: 'Detalii' },
  // { id: 'story', label: 'Program' },
  // { id: 'gallery', label: 'Galerie' },
  { id: 'rsvp', label: 'RSVP' },
]

const css = `
  .nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 var(--safe-right) 0 var(--safe-left);
    background: rgba(255, 254, 249, 0.92);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 rgba(0,0,0,0.04);
  }
  .nav-links {
    display: flex;
    gap: 0;
    list-style: none;
    width: 100%;
    max-width: 400px;
  }
  .nav-link {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-sans);
    font-size: 0.55rem;
    font-weight: 500;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--charcoal-light);
    cursor: pointer;
    background: none;
    border: none;
    padding: 16px 8px;
    min-height: 48px;
    position: relative;
    transition: color 0.3s;
  }
  .nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 20%;
    right: 20%;
    height: 2px;
    background: var(--gold);
    transform: scaleX(0);
    transition: transform 0.3s var(--ease-elegant);
  }
  .nav-link.active {
    color: var(--gold);
  }
  .nav-link.active::after {
    transform: scaleX(1);
  }

  @media (min-width: 481px) {
    .nav-links { gap: 8px; max-width: 500px; }
    .nav-link {
      font-size: 0.6rem;
      letter-spacing: 2px;
      padding: 18px 12px;
    }
  }

  @media (min-width: 769px) {
    .nav { padding: 0 40px; }
    .nav-links { gap: 16px; max-width: none; width: auto; }
    .nav-link {
      flex: none;
      font-size: 0.65rem;
      letter-spacing: 2.5px;
      padding: 20px 16px;
    }
    .nav-link:hover { color: var(--gold); }
    .nav-link:hover::after { transform: scaleX(1); }
  }
`

export default function Navigation() {
  const [visible, setVisible] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sections = links.map(l => l.id)

    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.5)

      let current = ''
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.4) current = id
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <style>{css}</style>
      <AnimatePresence>
        {visible && (
          <motion.nav
            className="nav"
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <ul className="nav-links">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                    onClick={() => scrollTo(link.id)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
