// components/sections/WhyBQL.tsx
'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import { WHY_BQL } from '@/constants'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

function StatCard({ stat, label, description, index }: {
  stat: string
  label: string
  description: string
  index: number
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  const [displayed, setDisplayed] = useState('0')
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return
    // Only animate purely numeric stats
    const numericValue = parseFloat(stat.replace(/[^0-9.]/g, ''))
    if (isNaN(numericValue)) {
      requestAnimationFrame(() => setDisplayed(stat))
      return
    }

    const suffix = stat.replace(/[0-9.]/g, '') // extracts 'hr', '×', etc.
    const duration = 1200
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out-cubic
      const current = Math.round(eased * numericValue)
      setDisplayed(`${current}${suffix}`)
      if (progress < 1) requestAnimationFrame(tick)
      else setDisplayed(stat)
    }
    requestAnimationFrame(tick)
  }, [isInView, stat])

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({ x: (y - 0.5) * -14, y: (x - 0.5) * 14 })
    setGlare({ x: x * 100, y: y * 100 })
  }

  const onMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  return (
    <motion.div
      variants={fadeUpVariant}
      custom={index}
      whileInView="enter"
      initial="initial"
      viewport={viewportOnce}
    >
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onMouseLeave}
        style={{
          background: '#16162A',
          border: hovered ? '1px solid rgba(0,217,255,0.3)' : '1px solid #252540',
          borderRadius: 'var(--radius-lg)',
          padding: '32px 28px',
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: hovered
            ? 'border-color 0.2s ease, box-shadow 0.2s ease'
            : 'border-color 0.3s ease, box-shadow 0.3s ease, transform 0.5s ease',
          boxShadow: hovered
            ? '0 0 24px rgba(0,217,255,0.18), 0 0 48px rgba(0,217,255,0.06)'
            : 'none',
          position: 'relative',
          overflow: 'hidden',
          willChange: 'transform',
          cursor: 'none',
        }}
      >
        {/* Glare */}
        {hovered && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(0,217,255,0.07) 0%, transparent 65%)`,
              pointerEvents: 'none',
              borderRadius: 'inherit',
            }}
          />
        )}

        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(36px, 4vw, 52px)',
          fontWeight: 700,
          color: '#00D9FF',
          lineHeight: 1,
          marginBottom: '12px',
          letterSpacing: '-0.03em',
        }}>
          {displayed}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '16px',
          fontWeight: 600,
          color: '#F0F0FA',
          marginBottom: '8px',
        }}>
          {label}
        </div>
        <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#9090B8' }}>
          {description}
        </p>
      </div>
    </motion.div>
  )
}

export default function WhyBQL() {
  return (
    <section className="section" style={{ background: 'var(--void)' }}>
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          style={{ marginBottom: '56px' }}
        >
          <motion.div variants={fadeUpVariant} custom={0}>
            <SectionLabel>Why Black Quantum Labs</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUpVariant}
            custom={1}
            style={{ fontSize: 'clamp(32px, 4vw, 52px)', maxWidth: '480px' }}
          >
            Built different.
            <br />
            <span className="gradient-text">By design.</span>
          </motion.h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px',
        }}>
          {WHY_BQL.map((item, i) => (
            <StatCard key={item.label} {...item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
