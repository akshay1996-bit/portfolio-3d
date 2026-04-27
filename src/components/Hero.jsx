import { useEffect, useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'

const HeroSphere = lazy(() => import('./three/HeroSphere'))

function useTypewriter(texts, speed = 60, pause = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [textIdx, setTextIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = texts[textIdx]
    let timeout

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed)
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setTextIdx((i) => (i + 1) % texts.length)
    }

    setDisplayed(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, textIdx, texts, speed, pause])

  return displayed
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero({ data }) {
  const p = data?.personal ?? {}
  const tagline = useTypewriter(p.taglines ?? ['Developer.', 'Creator.', 'Builder.'])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center"
      style={{ zIndex: 1 }}
    >
      <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center pt-24 pb-16">
        {/* Left — Text */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6"
        >
          <motion.div variants={item} className="section-tag">
            Hello, world!
          </motion.div>

          <motion.h1
            variants={item}
            className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight"
          >
            I'm{' '}
            <span className="gradient-text">{p.name ?? 'Your Name'}</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="text-2xl md:text-3xl font-semibold text-white/60 h-10"
          >
            {tagline}
            <span className="typewriter-cursor" />
          </motion.div>

          <motion.p
            variants={item}
            className="text-lg text-white/50 leading-relaxed max-w-md"
          >
            {p.bio}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 pt-2">
            <a href="#projects" className="btn-primary" data-hover>
              <span>View My Work</span>
            </a>
            <a href="#contact" className="btn-outline" data-hover>
              Contact Me
            </a>
          </motion.div>

          {/* Socials */}
          {p.social && (
            <motion.div variants={item} className="flex items-center gap-5 pt-2">
              {Object.entries(p.social).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  data-hover
                  className="text-white/35 hover:text-white transition-colors text-sm font-mono capitalize"
                >
                  {key}
                </a>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Right — 3D Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="hidden md:block"
          style={{ height: '520px', position: 'relative' }}
        >
          {/* Glow backdrop */}
          <div
            style={{
              position: 'absolute',
              inset: '10%',
              background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.25) 0%, transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />
          <Suspense fallback={null}>
            <HeroSphere />
          </Suspense>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-white/25 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-0.5 h-8 rounded-full"
          style={{ background: 'linear-gradient(to bottom, rgba(124,58,237,0.6), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
