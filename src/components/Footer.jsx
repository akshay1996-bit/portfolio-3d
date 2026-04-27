import { motion } from 'framer-motion'

export default function Footer({ data }) {
  const name = data?.personal?.name ?? 'Portfolio'
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative py-12 text-center"
      style={{
        zIndex: 1,
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className="w-10 h-10 rounded-xl mx-auto mb-6 flex items-center justify-center text-sm font-bold"
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
            boxShadow: '0 0 20px rgba(124,58,237,0.3)',
          }}
        >
          &lt;/&gt;
        </div>
        <p className="text-white/25 text-sm">
          © {year} {name}. Designed &amp; built with{' '}
          <span style={{ color: 'rgba(124,58,237,0.8)' }}>♥</span> and Three.js.
        </p>
        <motion.a
          href="#hero"
          data-hover
          whileHover={{ y: -2 }}
          className="inline-block mt-4 text-xs font-mono text-white/20 hover:text-accent transition-colors"
        >
          Back to top ↑
        </motion.a>
      </div>
    </footer>
  )
}
