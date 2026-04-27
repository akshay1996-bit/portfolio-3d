import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function SkillBar({ name, level, delay, inView }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-white/75">{name}</span>
        <span className="text-xs font-mono text-accent">{level}%</span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: delay + 0.3 }}
        />
      </div>
    </div>
  )
}

function SkillCard({ category, icon, items, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [hovered, setHovered] = useState(false)
  const [rotX, setRotX] = useState(0)
  const [rotY, setRotY] = useState(0)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12
    setRotX(y)
    setRotY(x)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      className="glass rounded-2xl p-7 tilt-card cursor-default"
      style={{
        transform: hovered
          ? `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`
          : 'perspective(800px) rotateX(0) rotateY(0)',
        transition: hovered ? 'transform 0.1s ease' : 'transform 0.5s ease',
        boxShadow: hovered ? '0 20px 60px rgba(124,58,237,0.2)' : 'none',
        border: hovered ? '1px solid rgba(124,58,237,0.3)' : '1px solid rgba(255,255,255,0.08)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setRotX(0); setRotY(0) }}
      onMouseMove={handleMouseMove}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          style={{ background: 'rgba(124,58,237,0.15)' }}
        >
          {icon}
        </div>
        <h3 className="font-bold text-lg">{category}</h3>
      </div>

      {/* Skill bars */}
      {items.map((skill, i) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          level={skill.level}
          delay={delay + i * 0.08}
          inView={inView}
        />
      ))}
    </motion.div>
  )
}

export default function Skills({ data }) {
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true })

  return (
    <section id="skills" style={{ zIndex: 1, position: 'relative' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div ref={headRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-tag"
          >
            What I Work With
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black mt-2"
          >
            My <span className="gradient-text">Skill Set</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-white/45 mt-4 max-w-lg mx-auto"
          >
            Technologies I've worked with across the full stack, from UI to infrastructure.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {(data?.skills ?? []).map((cat, i) => (
            <SkillCard
              key={cat.category}
              category={cat.category}
              icon={cat.icon}
              items={cat.items}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
