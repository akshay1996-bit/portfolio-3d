import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const steps = [20, 45, 70, 90, 100]
    let i = 0
    const iv = setInterval(() => {
      if (i < steps.length) {
        setProgress(steps[i])
        i++
      } else {
        clearInterval(iv)
        setTimeout(() => {
          setVisible(false)
          setTimeout(onComplete, 600)
        }, 400)
      }
    }, 280)
    return () => clearInterval(iv)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: '#0a0a12' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Logo mark */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                boxShadow: '0 0 40px rgba(124,58,237,0.5)',
              }}
            >
              &lt;/&gt;
            </div>
          </motion.div>

          {/* Progress */}
          <div className="w-48 mb-4">
            <div className="skill-bar">
              <div
                className="skill-bar-fill"
                style={{ width: `${progress}%`, transition: 'width 0.4s ease' }}
              />
            </div>
          </div>

          <motion.p
            className="text-xs font-mono text-white/30 tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Loading Portfolio
          </motion.p>

          <motion.p
            className="text-xs font-mono mt-1"
            style={{ color: 'rgba(6,182,212,0.6)' }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {progress}%
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
