import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-hover
      className="glass glass-hover rounded-xl px-5 py-4 flex items-center gap-3 group"
    >
      <span className="text-xl">{icon}</span>
      <span className="font-medium text-white/60 group-hover:text-white transition-colors text-sm capitalize">
        {label}
      </span>
      <span className="ml-auto text-white/25 group-hover:text-accent transition-colors text-xs">↗</span>
    </a>
  )
}

const SOCIAL_ICONS = {
  github: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-white/60">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  linkedin: (
    <svg width="20" height="20" fill="#0a66c2" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  twitter: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-[#1da1f2]">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.847L1.254 2.25H8.08l4.26 5.632L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  ),
}

export default function Contact({ data }) {
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true })
  const formRef = useRef(null)
  const formInView = useInView(formRef, { once: true, margin: '-60px' })

  const p = data?.personal ?? {}
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Opens mail client — replace with your preferred form handler
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`)
    window.open(`mailto:${p.email}?subject=${subject}&body=${body}`)
    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" style={{ zIndex: 1, position: 'relative' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div ref={headRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            className="section-tag"
          >
            Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black mt-2"
          >
            Let's <span className="gradient-text">Work Together</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
            className="text-white/45 mt-4 max-w-lg mx-auto"
          >
            Have a project in mind or just want to chat? My inbox is always open.
          </motion.p>
        </div>

        <div ref={formRef} className="grid md:grid-cols-5 gap-10 items-start">
          {/* Contact form — wider */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={formInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 flex flex-col gap-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono text-white/40 mb-2 uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full rounded-xl px-4 py-3 text-sm bg-white/5 border border-white/08 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 text-white placeholder-white/25 transition-all"
                    style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/40 mb-2 uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full rounded-xl px-4 py-3 text-sm bg-white/5 border focus:outline-none focus:ring-1 focus:ring-primary/50 text-white placeholder-white/25 transition-all"
                    style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-white/40 mb-2 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="w-full rounded-xl px-4 py-3 text-sm bg-white/5 border focus:outline-none focus:ring-1 focus:ring-primary/50 text-white placeholder-white/25 transition-all resize-none"
                  style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                />
              </div>

              <button type="submit" data-hover className="btn-primary self-start">
                <span>{status === 'sent' ? '✓ Message Sent!' : 'Send Message →'}</span>
              </button>
            </form>
          </motion.div>

          {/* Sidebar info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={formInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="md:col-span-2 flex flex-col gap-5"
          >
            {/* Email card */}
            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-mono text-white/35 uppercase tracking-wider mb-3">Email</p>
              <a
                href={`mailto:${p.email}`}
                data-hover
                className="text-accent hover:text-white transition-colors font-medium break-all"
              >
                {p.email}
              </a>
            </div>

            {/* Location */}
            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-mono text-white/35 uppercase tracking-wider mb-3">Location</p>
              <p className="text-white/70 font-medium">{p.location}</p>
            </div>

            {/* Social links */}
            {p.social && (
              <div className="flex flex-col gap-3">
                {Object.entries(p.social).map(([key, url]) => (
                  <SocialLink
                    key={key}
                    href={url}
                    label={key}
                    icon={SOCIAL_ICONS[key] ?? '🔗'}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
