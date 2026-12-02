import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { navigation } from '../data.js'

export function SiteHeader({ theme, setTheme, reduceMotion }) {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-26% 0px -58% 0px', threshold: [0, 0.1, 0.35, 0.65, 1] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark')

  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Saad Developer, home">
          <span className="brand-mark" aria-hidden="true">
            <svg className="brand-mark-svg" viewBox="0 0 40 40" fill="none">
              <rect x="1" y="1" width="38" height="38" rx="11" fill="#101421" stroke="url(#saadMarkBorder)" strokeWidth="1.2" />
              <defs>
                <linearGradient id="saadMarkBorder" x1="3" y1="2" x2="37" y2="38" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#9CB3FF" />
                  <stop offset="0.55" stopColor="#647FEA" />
                  <stop offset="1" stopColor="#B39AFF" />
                </linearGradient>
                <linearGradient id="saadMarkLetter" x1="12" y1="9" x2="29" y2="32" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" />
                  <stop offset="1" stopColor="#BFCBFF" />
                </linearGradient>
              </defs>
              <path d="M27.4 13.1C25.2 10.9 22.7 9.8 19.6 9.8C14.8 9.8 11.5 12.6 11.5 16.5C11.5 19.9 13.7 21.6 18.2 22.8L21.5 23.7C23.8 24.3 24.8 25.2 24.8 26.7C24.8 28.6 22.9 29.8 20 29.8C16.7 29.8 13.9 28.4 11.5 26.1" stroke="url(#saadMarkLetter)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M27.2 27.2L29.4 29.4" stroke="#9DABFF" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="brand-wordmark">SAAD <span>DEVELOPER</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map(({ label, href }) => (
            <a
              href={href}
              className={`nav-link${activeSection === href.slice(1) ? ' is-active' : ''}`}
              aria-current={activeSection === href.slice(1) ? 'location' : undefined}
              key={href}
            >
              {label}
              {activeSection === href.slice(1) && (
                <motion.span
                  className="nav-active-line"
                  layoutId="nav-active-line"
                  transition={{ duration: reduceMotion ? 0.01 : 0.25 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} strokeWidth={1.8} /> : <Moon size={17} strokeWidth={1.8} />}
          </button>
          <a className="header-contact" href="#contact">
            <span>Let’s talk</span><ArrowUpRight size={15} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.22, ease: 'easeOut' }}
          >
            <div className="mobile-nav-inner">
              {navigation.map(({ label, href }, index) => (
                <a
                  className={`mobile-nav-link${activeSection === href.slice(1) ? ' is-active' : ''}`}
                  href={href}
                  key={href}
                  onClick={closeMenu}
                >
                  <span className="mobile-nav-number">0{index + 1}</span>
                  <span>{label}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
