import { useState, Suspense, lazy } from 'react'
import { usePortfolioData } from './hooks/usePortfolioData'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

const Background3D = lazy(() => import('./components/three/Background3D'))

export default function App() {
  const { data, loading, error } = usePortfolioData()
  const [ready, setReady] = useState(false)

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-400 font-mono">Error loading data: {error}</p>
      </div>
    )
  }

  return (
    <>
      {/* Loading screen */}
      {!ready && <Loader onComplete={() => setReady(true)} />}

      {ready && (
        <div className="noise" style={{ position: 'relative', minHeight: '100vh' }}>
          {/* Custom cursor (desktop only) */}
          <CustomCursor />

          {/* Fixed 3D background */}
          <Suspense fallback={null}>
            <Background3D />
          </Suspense>

          {/* Radial gradient vignette on background */}
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 0,
              pointerEvents: 'none',
              background:
                'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,58,237,0.08) 0%, transparent 70%)',
            }}
          />

          {/* Main content */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <Navbar data={data} />
            <main>
              <Hero data={data} />
              <About data={data} />
              <Skills data={data} />
              <Projects data={data} />
              <Experience data={data} />
              <Contact data={data} />
            </main>
            <Footer data={data} />
          </div>
        </div>
      )}
    </>
  )
}
