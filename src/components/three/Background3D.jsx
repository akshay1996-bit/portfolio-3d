import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { useMousePosition } from '../../hooks/useMousePosition'

function ParticleNebula() {
  const pointsRef = useRef()
  const count = 2500

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      // Distribute particles in a large sphere
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 4 + Math.random() * 10

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6
      positions[i * 3 + 2] = r * Math.cos(phi)

      // Violet to cyan gradient
      const t = Math.random()
      colors[i * 3] = 0.35 + t * 0.35      // R
      colors[i * 3 + 1] = 0.1 + t * 0.45   // G
      colors[i * 3 + 2] = 0.65 + t * 0.35  // B

      sizes[i] = Math.random() * 0.8 + 0.2
    }

    return { positions, colors, sizes }
  }, [])

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    const t = clock.getElapsedTime()
    pointsRef.current.rotation.y = t * 0.03
    pointsRef.current.rotation.x = Math.sin(t * 0.02) * 0.1
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function FloatingShape({ position, geometry, color, speed = 1, rotAxis = [1, 1, 0] }) {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime() * speed
    meshRef.current.rotation.x = t * rotAxis[0] * 0.3
    meshRef.current.rotation.y = t * rotAxis[1] * 0.4
    meshRef.current.rotation.z = t * rotAxis[2] * 0.2
    meshRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.3
  })

  return (
    <mesh ref={meshRef} position={position}>
      {geometry}
      <meshStandardMaterial
        color={color}
        wireframe
        transparent
        opacity={0.25}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  )
}

function SceneContent({ mouseNormal }) {
  const groupRef = useRef()

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += (mouseNormal.normalX * 0.08 - groupRef.current.rotation.y) * 0.02
    groupRef.current.rotation.x += (-mouseNormal.normalY * 0.04 - groupRef.current.rotation.x) * 0.02
  })

  return (
    <group ref={groupRef}>
      <ParticleNebula />

      {/* Floating wireframe geometries */}
      <FloatingShape
        position={[-4, 1.5, -2]}
        geometry={<icosahedronGeometry args={[1, 1]} />}
        color="#7c3aed"
        speed={0.6}
        rotAxis={[1, 0.5, 0.2]}
      />
      <FloatingShape
        position={[4.5, -1, -3]}
        geometry={<torusGeometry args={[0.8, 0.3, 8, 16]} />}
        color="#06b6d4"
        speed={0.8}
        rotAxis={[0.5, 1, 0.5]}
      />
      <FloatingShape
        position={[-3, -2.5, -4]}
        geometry={<octahedronGeometry args={[0.9]} />}
        color="#2563eb"
        speed={0.5}
        rotAxis={[0.3, 1, 0.7]}
      />
      <FloatingShape
        position={[3.5, 2.5, -5]}
        geometry={<dodecahedronGeometry args={[0.7]} />}
        color="#8b5cf6"
        speed={0.7}
        rotAxis={[1, 0.3, 0.5]}
      />
      <FloatingShape
        position={[0, -3, -6]}
        geometry={<torusKnotGeometry args={[0.5, 0.15, 64, 8]} />}
        color="#06b6d4"
        speed={0.4}
        rotAxis={[0.5, 0.5, 1]}
      />

      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#7c3aed" />
      <pointLight position={[-5, -5, 5]} intensity={0.8} color="#06b6d4" />
    </group>
  )
}

export default function Background3D() {
  const mouse = useMousePosition()

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 70 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Stars radius={60} depth={30} count={1500} factor={2} fade speed={0.5} />
        <SceneContent mouseNormal={mouse} />
      </Canvas>
    </div>
  )
}
