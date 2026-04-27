import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay },
  },
})

function StatCard({ value, label, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      variants={fadeUp(delay)}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className="glass glass-hover rounded-2xl p-6 text-center"
    >
      <div className="gradient-text text-4xl font-black mb-1">{value}</div>
      <div className="text-white/45 text-sm font-medium">{label}</div>
    </motion.div>
  )
}

export default function About({ data }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const p = data?.personal ?? {}

  return (
    <section id="about" className="relative" style={{ zIndex: 1 }}>
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left — Visual */}
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="relative flex justify-center"
          >
            {/* Avatar frame */}
            <div className="relative">
              <div
                className="w-64 h-64 rounded-3xl overflow-hidden"
                style={{
                  border: '1px solid rgba(124,58,237,0.3)',
                  boxShadow: '0 0 60px rgba(124,58,237,0.2), 0 0 120px rgba(6,182,212,0.1)',
                }}
              >
                <img
                  src={p.avatar}
                  alt={p.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.style.background =
                      'linear-gradient(135deg, #1e1b4b, #0c1a2e)'
                  }}
                />
              </div>

              {/* Location badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="glass absolute -bottom-4 -right-4 rounded-xl px-4 py-2 flex items-center gap-2 text-sm"
              >
                <span>📍</span>
                <span className="text-white/70">{p.location}</span>
              </motion.div>

              {/* Available badge */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="glass absolute -top-4 -left-4 rounded-xl px-4 py-2 flex items-center gap-2 text-sm"
              >
                <span
                  className="w-2 h-2 rounded-full bg-green-400"
                  style={{ boxShadow: '0 0 8px rgba(74,222,128,0.8)' }}
                />
                <span className="text-white/70">Available for work</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Text */}
          <div className="flex flex-col gap-6">
            <motion.div
              variants={fadeUp(0.1)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="section-tag"
            >
              About Me
            </motion.div>

            <motion.h2
              variants={fadeUp(0.15)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="text-4xl md:text-5xl font-black leading-tight"
            >
              Crafting digital{' '}
              <span className="gradient-text">experiences</span>
            </motion.h2>

            <motion.p
              variants={fadeUp(0.2)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="text-white/55 leading-relaxed text-lg"
            >
              {p.bio}
            </motion.p>

            <motion.p
              variants={fadeUp(0.25)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="text-white/40 leading-relaxed"
            >
              When I'm not writing code, I explore emerging technologies, contribute to open-source
              projects, and stay at the intersection of design and engineering.
            </motion.p>

            <motion.a
              variants={fadeUp(0.3)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              href={`mailto:${p.email}`}
              data-hover
              className="inline-flex items-center gap-3 text-accent hover:gap-4 transition-all font-medium"
            >
              <span>{p.email}</span>
              <span>→</span>
            </motion.a>
          </div>
        </div>

        {/* Stats */}
        {p.stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
            {p.stats.map((stat, i) => (
              <StatCard key={stat.label} value={stat.value} label={stat.label} delay={i * 0.08} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
