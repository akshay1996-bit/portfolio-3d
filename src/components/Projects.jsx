import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

function ProjectCard({ project, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [hovered, setHovered] = useState(false)
  const [rotX, setRotX] = useState(0)
  const [rotY, setRotY] = useState(0)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10
    setRotX(y)
    setRotY(x)
  }

  const tagColors = [
    'rgba(124,58,237,0.2)',
    'rgba(6,182,212,0.2)',
    'rgba(37,99,235,0.2)',
    'rgba(139,92,246,0.2)',
  ]

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      className="glass rounded-2xl overflow-hidden tilt-card group cursor-default"
      style={{
        transform: hovered
          ? `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`
          : 'perspective(900px) rotateX(0) rotateY(0)',
        transition: hovered ? 'transform 0.15s ease, box-shadow 0.3s ease, border 0.3s ease' : 'transform 0.5s ease, box-shadow 0.5s ease, border 0.5s ease',
        boxShadow: hovered
          ? '0 25px 80px rgba(124,58,237,0.25), 0 0 0 1px rgba(124,58,237,0.3)'
          : '0 0 0 1px rgba(255,255,255,0.06)',
        border: 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setRotX(0); setRotY(0) }}
      onMouseMove={handleMouseMove}
    >
      {/* Top gradient bar */}
      <div
        style={{
          height: '3px',
          background: 'linear-gradient(90deg, #7c3aed, #2563eb, #06b6d4)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Image / placeholder */}
      <div
        className="relative overflow-hidden"
        style={{ height: '200px' }}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            style={{
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.5s ease',
            }}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.1) 100%)`,
            }}
          >
            {/* Decorative grid */}
            <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.15 }}>
              <defs>
                <pattern id={`grid-${project.id}`} width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
            </svg>
            <span className="text-5xl font-black gradient-text relative z-10">
              {project.title.slice(0, 2)}
            </span>
          </div>
        )}

        {/* Overlay on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center gap-4"
              style={{ background: 'rgba(10,10,18,0.7)', backdropFilter: 'blur(4px)' }}
            >
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  data-hover
                  className="glass rounded-xl px-4 py-2 text-sm font-medium hover:bg-white/10 transition-colors flex items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  Code
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  data-hover
                  className="btn-primary text-sm py-2 px-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Live Demo →</span>
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold mb-2 group-hover:gradient-text transition-all">
          {project.title}
        </h3>
        <p className="text-white/50 text-sm leading-relaxed mb-4">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span
              key={tag}
              className="text-xs font-mono px-3 py-1 rounded-full"
              style={{
                background: tagColors[i % tagColors.length],
                color: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects({ data }) {
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true })
  const [showAll, setShowAll] = useState(false)

  const projects = data?.projects ?? []
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  const visible = showAll ? projects : featured

  return (
    <section id="projects" style={{ zIndex: 1, position: 'relative' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div ref={headRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-tag"
          >
            Selected Work
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black mt-2"
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-white/45 mt-4 max-w-lg mx-auto"
          >
            A selection of projects I've built — from side experiments to production systems.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 0.08} />
          ))}
        </div>

        {/* Show more */}
        {rest.length > 0 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              data-hover
              className="btn-outline"
            >
              {showAll ? 'Show Less' : `Show All Projects (${projects.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
