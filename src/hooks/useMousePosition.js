import { useState, useEffect } from 'react'

export function useMousePosition() {
  const [mouse, setMouse] = useState({ x: 0, y: 0, normalX: 0, normalY: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
        // Normalized -1 to 1
        normalX: (e.clientX / window.innerWidth) * 2 - 1,
        normalY: -((e.clientY / window.innerHeight) * 2 - 1),
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return mouse
}
