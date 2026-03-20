// components/sections/WhyBQL.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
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
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      variants={fadeUpVariant}
      custom={index}
      whileInView="enter"
      initial="initial"
      viewport={viewportOnce}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--quantum-slate)',
        border: hovered ? '1px solid rgba(0,217,255,0.25)' : '1px solid var(--dark-matter)',
        borderRadius: 'var(--radius-lg)',
        padding: '32px 28px',
        transform: hovered ? 'scale(1.02)' : 'scale(1)',
        boxShadow: hovered ? 'var(--glow-cyan)' : 'none',
        transition: 'all 0.2s ease',
      }}
    >
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(36px, 4vw, 48px)',
        fontWeight: 700,
        color: 'var(--plasma-cyan)',
        lineHeight: 1,
        marginBottom: '12px',
        letterSpacing: '-0.03em',
      }}>
        {stat}
      </div>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: '16px',
        fontWeight: 600,
        color: 'var(--pure-signal)',
        marginBottom: '8px',
      }}>
        {label}
      </div>
      <p style={{ fontSize: '14px', lineHeight: 1.6 }}>
        {description}
      </p>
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

        {/* 2×2 grid */}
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
