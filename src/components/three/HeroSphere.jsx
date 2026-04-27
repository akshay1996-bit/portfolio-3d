import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

/* ─── Silver MacBook with light-mode Figma UI ───────────── */
function Laptop() {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    groupRef.current.rotation.y = -0.2 + Math.sin(t * 0.28) * 0.16
    groupRef.current.position.y = Math.sin(t * 0.55) * 0.09
  })

  // Brushed silver — stands out against dark bg
  const silver = (
    <meshPhysicalMaterial
      color="#c4c4d8"
      metalness={0.9}
      roughness={0.08}
      reflectivity={1}
    />
  )
  // Slightly darker underside
  const silverDark = (
    <meshPhysicalMaterial
      color="#a8a8bf"
      metalness={0.88}
      roughness={0.12}
      reflectivity={1}
    />
  )

  const screenTilt = -Math.PI * 0.06

  return (
    <group ref={groupRef} scale={1.08}>
      {/* ── BASE ── */}
      <RoundedBox args={[3.15, 0.11, 2.05]} radius={0.06} smoothness={4} position={[0, 0, 0]}>
        {silver}
      </RoundedBox>
      {/* Bottom face darker */}
      <mesh position={[0, -0.056, 0]}>
        <planeGeometry args={[3.05, 1.97]} />
        {silverDark}
      </mesh>
      {/* Keyboard recess */}
      <mesh position={[0, 0.058, 0.05]}>
        <planeGeometry args={[2.6, 1.62]} />
        <meshStandardMaterial color="#9898b4" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Trackpad */}
      <RoundedBox args={[0.72, 0.01, 0.48]} radius={0.03} smoothness={4} position={[0, 0.06, 0.57]}>
        <meshPhysicalMaterial color="#b0b0c8" metalness={0.75} roughness={0.2} />
      </RoundedBox>
      {/* Logo on base top (Apple-style) */}
      <mesh position={[0, 0.059, -0.4]}>
        <circleGeometry args={[0.08, 32]} />
        <meshStandardMaterial color="#d8d8ec" metalness={0.9} roughness={0.05} />
      </mesh>

      {/* ── SCREEN LID ── */}
      <group position={[0, 0.055, -0.98]} rotation={[screenTilt, 0, 0]}>
        <RoundedBox args={[3.15, 2.1, 0.09]} radius={0.06} smoothness={4}>
          {silver}
        </RoundedBox>

        {/* ── DISPLAY (front face) ── */}
        <group position={[0, 0, 0.048]}>

          {/* Screen bezel */}
          <mesh>
            <planeGeometry args={[2.88, 1.88]} />
            <meshStandardMaterial color="#0d0d18" />
          </mesh>

          {/* ── LIGHT-MODE UI ── */}

          {/* Full screen background — off-white */}
          <mesh position={[0, 0, 0.001]}>
            <planeGeometry args={[2.72, 1.76]} />
            <meshStandardMaterial color="#f0f0f8" />
          </mesh>

          {/* ── TOP TOOLBAR (purple) ── */}
          <mesh position={[0, 0.82, 0.002]}>
            <planeGeometry args={[2.72, 0.14]} />
            <meshStandardMaterial color="#6d28d9" emissive="#7c3aed" emissiveIntensity={0.5} />
          </mesh>
          {/* Toolbar icons */}
          {[-1.1, -0.92, -0.74, -0.56].map((x, i) => (
            <mesh key={i} position={[x, 0.82, 0.003]}>
              <planeGeometry args={[0.09, 0.07]} />
              <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.8} transparent opacity={0.7} />
            </mesh>
          ))}
          {/* Active tool highlight */}
          <mesh position={[-0.74, 0.82, 0.003]}>
            <planeGeometry args={[0.13, 0.1]} />
            <meshStandardMaterial color="#a78bfa" emissive="#a78bfa" emissiveIntensity={1.2} transparent opacity={0.5} />
          </mesh>
          {/* Toolbar right buttons */}
          {[0.7, 0.88, 1.06].map((x, i) => (
            <mesh key={i} position={[x, 0.82, 0.003]}>
              <planeGeometry args={[0.12, 0.07]} />
              <meshStandardMaterial
                color={i === 0 ? '#a78bfa' : '#ffffff'}
                emissive={i === 0 ? '#7c3aed' : '#cccccc'}
                emissiveIntensity={i === 0 ? 1 : 0.3}
                transparent opacity={0.85}
              />
            </mesh>
          ))}

          {/* ── LEFT LAYERS PANEL ── */}
          <mesh position={[-1.13, -0.03, 0.002]}>
            <planeGeometry args={[0.44, 1.6]} />
            <meshStandardMaterial color="#f8f8ff" />
          </mesh>
          {/* Panel header */}
          <mesh position={[-1.13, 0.72, 0.003]}>
            <planeGeometry args={[0.44, 0.1]} />
            <meshStandardMaterial color="#ebebf8" />
          </mesh>
          <mesh position={[-1.13, 0.71, 0.004]}>
            <planeGeometry args={[0.2, 0.04]} />
            <meshStandardMaterial color="#6d28d9" emissive="#7c3aed" emissiveIntensity={0.6} />
          </mesh>
          {/* Layer rows */}
          {[0.52, 0.38, 0.24, 0.1, -0.04, -0.18, -0.32, -0.46].map((y, i) => (
            <group key={i}>
              <mesh position={[-1.13, y, 0.003]}>
                <planeGeometry args={[0.36, 0.075]} />
                <meshStandardMaterial
                  color={i === 2 ? '#ede9fe' : '#f0f0fa'}
                  emissive={i === 2 ? '#7c3aed' : '#e0e0f0'}
                  emissiveIntensity={0.3}
                />
              </mesh>
              {/* Layer color dot */}
              <mesh position={[-1.27, y, 0.004]}>
                <circleGeometry args={[0.018, 12]} />
                <meshStandardMaterial
                  color={['#7c3aed','#06b6d4','#f472b6','#10b981','#f59e0b','#ef4444','#3b82f6','#8b5cf6'][i]}
                  emissive={['#7c3aed','#06b6d4','#f472b6','#10b981','#f59e0b','#ef4444','#3b82f6','#8b5cf6'][i]}
                  emissiveIntensity={1.2}
                />
              </mesh>
            </group>
          ))}

          {/* ── RIGHT PROPERTIES PANEL ── */}
          <mesh position={[1.16, -0.03, 0.002]}>
            <planeGeometry args={[0.38, 1.6]} />
            <meshStandardMaterial color="#f8f8ff" />
          </mesh>
          {/* Panel header */}
          <mesh position={[1.16, 0.72, 0.003]}>
            <planeGeometry args={[0.38, 0.1]} />
            <meshStandardMaterial color="#ebebf8" />
          </mesh>
          <mesh position={[1.16, 0.71, 0.004]}>
            <planeGeometry args={[0.18, 0.04]} />
            <meshStandardMaterial color="#6d28d9" emissive="#7c3aed" emissiveIntensity={0.6} />
          </mesh>
          {/* Section labels */}
          {[0.52, 0.28, 0.02, -0.26, -0.52].map((y, i) => (
            <group key={i}>
              {/* Section divider */}
              <mesh position={[1.16, y + 0.07, 0.003]}>
                <planeGeometry args={[0.32, 0.01]} />
                <meshStandardMaterial color="#d8d8ee" />
              </mesh>
              {/* Section title */}
              <mesh position={[0.98, y + 0.04, 0.003]}>
                <planeGeometry args={[0.1, 0.03]} />
                <meshStandardMaterial color="#9090b0" />
              </mesh>
              {/* Input fields */}
              {[0, 0.13].map((dx, j) => (
                <mesh key={j} position={[1.08 + dx, y - 0.04, 0.003]}>
                  <planeGeometry args={[0.1, 0.055]} />
                  <meshStandardMaterial color="#ebebf8" />
                </mesh>
              ))}
            </group>
          ))}
          {/* Color fill chip */}
          <mesh position={[1.04, -0.7, 0.003]}>
            <planeGeometry args={[0.12, 0.12]} />
            <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={1.5} />
          </mesh>
          <mesh position={[1.2, -0.7, 0.003]}>
            <planeGeometry args={[0.12, 0.12]} />
            <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={1.5} />
          </mesh>

          {/* ── MAIN CANVAS AREA ── */}
          <mesh position={[0.02, -0.06, 0.002]}>
            <planeGeometry args={[1.7, 1.56]} />
            <meshStandardMaterial color="#e0e0ee" />
          </mesh>

          {/* ── ARTBOARD (white) ── */}
          <mesh position={[0.02, -0.02, 0.003]}>
            <planeGeometry args={[1.35, 1.1]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>

          {/* Artboard label */}
          <mesh position={[-0.6, 0.56, 0.004]}>
            <planeGeometry args={[0.22, 0.04]} />
            <meshStandardMaterial color="#9090b0" />
          </mesh>

          {/* ── DESIGN CONTENT (landing page mockup) ── */}

          {/* Hero section — gradient bar */}
          <mesh position={[0.02, 0.36, 0.004]}>
            <planeGeometry args={[1.3, 0.34]} />
            <meshStandardMaterial color="#ede9fe" emissive="#7c3aed" emissiveIntensity={0.15} />
          </mesh>

          {/* Purple circle logo */}
          <mesh position={[-0.48, 0.38, 0.005]}>
            <circleGeometry args={[0.065, 32]} />
            <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={2} />
          </mesh>

          {/* Heading text blocks */}
          <mesh position={[0.04, 0.42, 0.005]}>
            <planeGeometry args={[0.55, 0.048]} />
            <meshStandardMaterial color="#1e1b4b" emissive="#3730a3" emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[-0.06, 0.36, 0.005]}>
            <planeGeometry args={[0.4, 0.035]} />
            <meshStandardMaterial color="#4c1d95" emissive="#6d28d9" emissiveIntensity={0.4} />
          </mesh>

          {/* CTA button — purple */}
          <mesh position={[-0.25, 0.27, 0.005]}>
            <planeGeometry args={[0.25, 0.06]} />
            <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={1.8} />
          </mesh>
          {/* CTA button — outline */}
          <mesh position={[0.04, 0.27, 0.005]}>
            <planeGeometry args={[0.2, 0.055]} />
            <meshStandardMaterial color="#ede9fe" emissive="#7c3aed" emissiveIntensity={0.3} />
          </mesh>

          {/* Feature cards row */}
          {[-0.42, -0.02, 0.38].map((x, i) => (
            <group key={i}>
              <mesh position={[x, 0.09, 0.004]}>
                <planeGeometry args={[0.34, 0.28]} />
                <meshStandardMaterial
                  color={['#f5f3ff','#ecfeff','#fdf2f8'][i]}
                  emissive={['#7c3aed','#06b6d4','#f472b6'][i]}
                  emissiveIntensity={0.12}
                />
              </mesh>
              {/* Card icon */}
              <mesh position={[x - 0.1, 0.15, 0.005]}>
                <circleGeometry args={[0.04, 16]} />
                <meshStandardMaterial
                  color={['#7c3aed','#06b6d4','#f472b6'][i]}
                  emissive={['#7c3aed','#06b6d4','#f472b6'][i]}
                  emissiveIntensity={2}
                />
              </mesh>
              {/* Card text */}
              <mesh position={[x + 0.01, 0.1, 0.005]}>
                <planeGeometry args={[0.2, 0.025]} />
                <meshStandardMaterial color="#1e1b4b" />
              </mesh>
              <mesh position={[x, 0.04, 0.005]}>
                <planeGeometry args={[0.24, 0.02]} />
                <meshStandardMaterial color="#9090b0" />
              </mesh>
            </group>
          ))}

          {/* Stats bar */}
          <mesh position={[0.02, -0.2, 0.004]}>
            <planeGeometry args={[1.3, 0.12]} />
            <meshStandardMaterial color="#f5f3ff" emissive="#7c3aed" emissiveIntensity={0.08} />
          </mesh>
          {[-0.45, -0.15, 0.15, 0.45].map((x, i) => (
            <group key={i}>
              <mesh position={[x, -0.19, 0.005]}>
                <planeGeometry args={[0.12, 0.06]} />
                <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.7} transparent opacity={0.7} />
              </mesh>
              <mesh position={[x, -0.22, 0.005]}>
                <planeGeometry args={[0.1, 0.02]} />
                <meshStandardMaterial color="#9090b0" />
              </mesh>
            </group>
          ))}

          {/* Footer strip */}
          <mesh position={[0.02, -0.42, 0.004]}>
            <planeGeometry args={[1.3, 0.22]} />
            <meshStandardMaterial color="#1e1b4b" emissive="#3730a3" emissiveIntensity={0.4} />
          </mesh>
          {[-0.4, -0.15, 0.1, 0.35].map((x, i) => (
            <mesh key={i} position={[x, -0.42, 0.005]}>
              <planeGeometry args={[0.14, 0.03]} />
              <meshStandardMaterial color="#a78bfa" emissive="#a78bfa" emissiveIntensity={0.5} transparent opacity={0.7} />
            </mesh>
          ))}

          {/* Selection box overlay (dashed selection) */}
          <mesh position={[-0.27, 0.09, 0.006]}>
            <planeGeometry args={[0.36, 0.3]} />
            <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.5} transparent opacity={0.08} />
          </mesh>
          {/* Selection handles */}
          {[
            [-0.45, 0.24], [-0.27, 0.24], [-0.09, 0.24],
            [-0.45, 0.09], [-0.09, 0.09],
            [-0.45,-0.06], [-0.27,-0.06], [-0.09,-0.06],
          ].map(([x, y], i) => (
            <mesh key={i} position={[x, y, 0.007]}>
              <boxGeometry args={[0.022, 0.022, 0.005]} />
              <meshStandardMaterial color="#ffffff" emissive="#7c3aed" emissiveIntensity={1} />
            </mesh>
          ))}

          {/* Camera dot */}
          <mesh position={[0, 0.93, 0.002]}>
            <circleGeometry args={[0.024, 16]} />
            <meshStandardMaterial color="#222233" />
          </mesh>
        </group>
      </group>
    </group>
  )
}

/* ─── Floating color swatch (bright) ─────────────────────── */
function ColorSwatch({ position, color, delay, size = 0.24 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + delay
    ref.current.position.y = position[1] + Math.sin(t * 0.75) * 0.13
    ref.current.rotation.z = Math.sin(t * 0.4) * 0.25
    ref.current.rotation.y = t * 0.4
  })
  return (
    <mesh ref={ref} position={position}>
      <RoundedBox args={[size, size, size * 0.28]} radius={0.035} smoothness={4}>
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          metalness={0.0}
          roughness={0.2}
        />
      </RoundedBox>
    </mesh>
  )
}

/* ─── Floating UI card (white + accent) ──────────────────── */
function UICard({ position, delay, accent, w = 0.78, h = 0.52 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + delay
    ref.current.position.y = position[1] + Math.sin(t * 0.6) * 0.12
    ref.current.rotation.y = Math.sin(t * 0.3) * 0.18
    ref.current.rotation.x = Math.sin(t * 0.35) * 0.07
  })
  return (
    <group ref={ref} position={position}>
      {/* Card body — white */}
      <RoundedBox args={[w, h, 0.045]} radius={0.04} smoothness={4}>
        <meshPhysicalMaterial color="#f5f3ff" metalness={0.0} roughness={0.35} />
      </RoundedBox>
      {/* Top accent stripe */}
      <mesh position={[0, h / 2 - 0.04, 0.026]}>
        <planeGeometry args={[w - 0.04, 0.065]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.4} />
      </mesh>
      {/* Divider */}
      <mesh position={[0, h / 2 - 0.1, 0.026]}>
        <planeGeometry args={[w - 0.04, 0.008]} />
        <meshStandardMaterial color="#ddd8f8" />
      </mesh>
      {/* Content lines */}
      {[0.06, -0.02, -0.1].map((y, i) => (
        <mesh key={i} position={[-(i * 0.02), y, 0.026]}>
          <planeGeometry args={[0.5 - i * 0.1, 0.028]} />
          <meshStandardMaterial color={i === 0 ? '#1e1b4b' : '#9090b0'} />
        </mesh>
      ))}
      {/* Mini badge */}
      <mesh position={[0.22, -0.16, 0.026]}>
        <planeGeometry args={[0.16, 0.055]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.2} transparent opacity={0.85} />
      </mesh>
    </group>
  )
}

/* ─── Pen / stylus tool ───────────────────────────────────── */
function PenTool({ position }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    ref.current.position.y = position[1] + Math.sin(t * 0.7 + 1) * 0.11
    ref.current.rotation.z = -Math.PI / 4 + Math.sin(t * 0.3) * 0.1
  })
  return (
    <group ref={ref} position={position} rotation={[0, 0.3, -Math.PI / 4]}>
      {/* Body */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.042, 0.05, 0.52, 10]} />
        <meshPhysicalMaterial color="#ffffff" metalness={0.1} roughness={0.25} />
      </mesh>
      {/* Purple grip band */}
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.052, 0.052, 0.08, 10]} />
        <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={1.2} />
      </mesh>
      {/* Tip cone */}
      <mesh position={[0, -0.075, 0]}>
        <coneGeometry args={[0.042, 0.2, 10]} />
        <meshPhysicalMaterial color="#e0d8ff" metalness={0.2} roughness={0.2} />
      </mesh>
      {/* Glowing nib */}
      <mesh position={[0, -0.18, 0]}>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshStandardMaterial color="#ffffff" emissive="#a78bfa" emissiveIntensity={4} />
      </mesh>
      {/* Clip */}
      <mesh position={[0.048, 0.18, 0]}>
        <boxGeometry args={[0.012, 0.36, 0.012]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={1.5} />
      </mesh>
    </group>
  )
}

/* ─── Bezier anchor nodes ─────────────────────────────────── */
function AnchorNodes() {
  const ref = useRef()
  const nodes = useMemo(() => [
    [-1.9, 0.65, 0.5],
    [-2.05, -0.25, 0.25],
    [ 1.95, 0.25, 0.45],
  ], [])

  useFrame(({ clock }) => {
    ref.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.2) * 0.04
  })

  return (
    <group ref={ref}>
      {nodes.map((pos, i) => (
        <group key={i}>
          <mesh position={pos} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.08, 0.08, 0.08]} />
            <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={2.5} />
          </mesh>
          <mesh position={[pos[0] + 0.2, pos[1] + 0.12, pos[2]]}>
            <boxGeometry args={[0.36, 0.01, 0.01]} />
            <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.6} transparent opacity={0.4} />
          </mesh>
          <mesh position={[pos[0] + 0.38, pos[1] + 0.12, pos[2]]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color="#ffffff" emissive="#06b6d4" emissiveIntensity={3} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ─── Main scene ──────────────────────────────────────────── */
function Scene() {
  return (
    <>
      <Float speed={0.7} rotationIntensity={0.04} floatIntensity={0.12}>
        <Laptop />
      </Float>

      {/* Bright colour swatches */}
      <ColorSwatch position={[-2.25,  0.8, 0.6]} color="#7c3aed" delay={0}   />
      <ColorSwatch position={[-2.45, -0.1, 0.3]} color="#06b6d4" delay={1.3} />
      <ColorSwatch position={[-2.15, -0.95,0.5]} color="#f472b6" delay={2.5} />
      <ColorSwatch position={[ 2.3,   0.7, 0.4]} color="#10b981" delay={0.9} />
      <ColorSwatch position={[ 2.55, -0.35,0.3]} color="#f59e0b" delay={1.9} />
      <ColorSwatch position={[ 2.1,  -1.2, 0.5]} color="#3b82f6" delay={3.1} size={0.19} />

      {/* White UI cards */}
      <UICard position={[ 2.35,  1.2, 0.2]} delay={0.5}  accent="#7c3aed" />
      <UICard position={[-2.35, -1.5, 0.1]} delay={1.1}  accent="#06b6d4" />

      {/* Pen tool */}
      <PenTool position={[2.1, -1.4, 0.9]} />

      {/* Bezier nodes */}
      <AnchorNodes />

      {/* Sparkles */}
      <Sparkles count={55} scale={6} size={1.4} speed={0.3} opacity={0.55} color="#a78bfa" />
      <Sparkles count={28} scale={5} size={0.9} speed={0.2} opacity={0.4}  color="#06b6d4" />

      {/* ── Lighting — product render ── */}
      <ambientLight intensity={0.5} color="#ffffff" />

      {/* Strong top-left key — makes silver shine */}
      <pointLight position={[-5, 6, 4]}  intensity={8}  color="#ffffff" />
      {/* Purple fill from front-right */}
      <pointLight position={[4, 2, 4]}   intensity={4}  color="#8b5cf6" />
      {/* Cyan rim from right-low */}
      <pointLight position={[3, -3, 2]}  intensity={3}  color="#06b6d4" />
      {/* Screen glow (simulated) */}
      <pointLight position={[0, 0.5, 3]} intensity={2}  color="#ede9fe" />
      {/* Warm backlight */}
      <pointLight position={[0, -5, -1]} intensity={1.5} color="#7c3aed" />
    </>
  )
}

export default function HeroSphere() {
  return (
    <Canvas
      camera={{ position: [0, 0.6, 5.8], fov: 52 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      style={{ width: '100%', height: '100%' }}
    >
      <Scene />
    </Canvas>
  )
}
