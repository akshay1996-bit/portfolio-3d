import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function ExperienceCard({ item, index, inView }) {
  const isLeft = index % 2 === 0

  return (
    <div className="relative grid md:grid-cols-2 gap-8 mb-12">
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
        className="hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 w-4 h-4 rounded-full z-10 items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
          boxShadow: '0 0 20px rgba(124,58,237,0.6)',
        }}
      />

      {/* Mobile dot */}
      <div
        className="md:hidden absolute left-3 top-8 w-3 h-3 rounded-full"
        style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
      />

      {/* Card — alternates sides on desktop */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.15 }}
        className={`glass glass-hover rounded-2xl p-7 ml-10 md:ml-0 ${
          isLeft ? 'md:col-start-1' : 'md:col-start-2'
        }`}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-bold text-white">{item.role}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="gradient-text font-semibold text-sm">{item.company}</span>
              <span className="text-white/25">·</span>
              <span className="text-white/40 text-sm">{item.location}</span>
            </div>
          </div>
          <span
            className="text-xs font-mono px-3 py-1.5 rounded-full shrink-0"
            style={{
              background: 'rgba(6,182,212,0.1)',
              color: '#06b6d4',
              border: '1px solid rgba(6,182,212,0.2)',
            }}
          >
            {item.period}
          </span>
        </div>

        {/* Description */}
        <p className="text-white/55 text-sm leading-relaxed mb-5">{item.description}</p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {item.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-mono px-2.5 py-1 rounded-lg"
              style={{
                background: 'rgba(124,58,237,0.12)',
                color: '#a78bfa',
                border: '1px solid rgba(124,58,237,0.2)',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default function Experience({ data }) {
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true })
  const bodyRef = useRef(null)
  const bodyInView = useInView(bodyRef, { once: true, margin: '-80px' })

  const experience = data?.experience ?? []
  const education = data?.education ?? []

  return (
    <section id="experience" style={{ zIndex: 1, position: 'relative' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div ref={headRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            className="section-tag"
          >
            Career Path
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black mt-2"
          >
            Work <span className="gradient-text">Experience</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div ref={bodyRef} className="relative">
          {/* Vertical line */}
          <div className="timeline-line hidden md:block" />

          {experience.map((item, i) => (
            <ExperienceCard key={item.id} item={item} index={i} inView={bodyInView} />
          ))}
        </div>

        {/* Education */}
        {education.length > 0 && (
          <div className="mt-20">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={bodyInView ? { opacity: 1, y: 0 } : {}}
              className="text-2xl font-black text-center mb-10"
            >
              <span className="gradient-text">Education</span>
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, y: 30 }}
                  animate={bodyInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1 }}
                  className="glass glass-hover rounded-2xl p-7"
                >
                  <div className="gradient-text font-bold text-lg mb-1">{edu.institution}</div>
                  <div className="text-white/70 font-medium mb-2">{edu.degree}</div>
                  <div className="flex items-center justify-between text-sm text-white/40">
                    <span>{edu.period}</span>
                    {edu.gpa && <span>GPA {edu.gpa}</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
