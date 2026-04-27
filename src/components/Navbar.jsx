import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ data }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = NAV_ITEMS.map((n) => n.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const initials = data?.personal?.name
    ? data.personal.name.split(' ').map((w) => w[0]).join('')
    : '<>'

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-40"
        style={{
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          background: scrolled ? 'rgba(10,10,18,0.85)' : 'transparent',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group" data-hover>
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
                boxShadow: '0 0 20px rgba(124,58,237,0.4)',
                transition: 'box-shadow 0.3s ease',
              }}
            >
              {initials}
            </div>
            <span className="font-semibold text-white/80 group-hover:text-white transition-colors">
              {data?.personal?.name?.split(' ')[0] ?? 'Portfolio'}
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const id = item.href.slice(1)
              return (
                <a
                  key={item.label}
                  href={item.href}
                  data-hover
                  className="relative px-4 py-2 text-sm font-medium transition-colors rounded-lg"
                  style={{ color: active === id ? '#06b6d4' : 'rgba(255,255,255,0.55)' }}
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'rgba(6,182,212,0.08)' }}
                    />
                  )}
                  <span className="relative z-10 hover:text-white transition-colors">
                    {item.label}
                  </span>
                </a>
              )
            })}
            <a
              href={data?.personal?.resumeUrl ?? '#'}
              target="_blank"
              rel="noreferrer"
              data-hover
              className="ml-3 btn-primary text-sm py-2 px-5"
            >
              <span>Resume</span>
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            data-hover
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block h-0.5 bg-white/70 transition-all duration-300"
                style={{
                  width: i === 1 ? (menuOpen ? '16px' : '24px') : '24px',
                  transform:
                    menuOpen
                      ? i === 0
                        ? 'rotate(45deg) translate(5px, 5px)'
                        : i === 2
                        ? 'rotate(-45deg) translate(5px, -5px)'
                        : 'opacity:0'
                      : 'none',
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-4 right-4 z-40 glass rounded-2xl p-6 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 px-4 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all font-medium"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={data?.personal?.resumeUrl ?? '#'}
                target="_blank"
                rel="noreferrer"
                className="mt-2 btn-primary text-center text-sm"
              >
                <span>Resume</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
