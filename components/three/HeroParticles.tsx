'use client'

import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const getParticleCount = () => {
  if (typeof window === 'undefined') return 600
  return window.innerWidth < 768 ? 600 : 2000
}

// Suppress noisy THREE.Clock warnings in development
if (typeof window !== 'undefined') {
  const originalWarn = console.warn
  console.warn = (...args: unknown[]) => {
    if (typeof args[0] === 'string' && args[0].includes('THREE.Clock')) return
    originalWarn(...args)
  }
}

function ParticleField() {
  const meshRef = useRef<THREE.Points>(null)
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const { positions, colors } = useMemo(() => {
    const count = getParticleCount()
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    // Mulberry32 seeded PRNG — deterministic, avoids impure-function lint error
    const rng = (() => { let s = 0x9e3779b9; return () => { s |= 0; let t = (s += 0x6d2b79f5); t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; } })()

    for (let i = 0; i < count; i++) {
      // Spread across 3 Z depth layers for parallax
      const layer = Math.floor(i / (count / 3))
      positions[i * 3]     = (rng() - 0.5) * 22
      positions[i * 3 + 1] = (rng() - 0.5) * 22
      positions[i * 3 + 2] = layer === 0 ? -4 : layer === 1 ? 0 : 3

      // 60% cyan, 40% violet
      if (rng() > 0.4) {
        // #00D9FF plasma cyan
        colors[i * 3]     = 0.0
        colors[i * 3 + 1] = 0.85
        colors[i * 3 + 2] = 1.0
      } else {
        // #7B2FFF quantum violet
        colors[i * 3]     = 0.48
        colors[i * 3 + 1] = 0.18
        colors[i * 3 + 2] = 1.0
      }
    }
    return { positions, colors }
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime()

    // Smooth mouse lerp
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.04
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.04

    // Gentle drift + mouse parallax
    meshRef.current.rotation.y = t * 0.015 + mouse.current.x * 0.08
    meshRef.current.rotation.x = Math.sin(t * 0.008) * 0.04 + mouse.current.y * 0.06
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
        size={0.045}
        depthWrite={false}
      />
    </points>
  )
}

export default function HeroParticles() {
  return (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 70 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ParticleField />
      </Canvas>
    </div>
  )
}
