// components/sections/ServicesOverview.tsx
'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { SERVICE_CLUSTERS } from '@/constants'
import { staggerContainer, fadeUpVariant, viewportOnce } from '@/lib/motion'

const ICONS: Record<string, React.ReactNode> = {
  hexagon: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M11 2L19.66 7V17L11 22L2.34 17V7L11 2Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  diamond: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M11 2L20 11L11 20L2 11L11 2Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  circle: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="8.5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="11" cy="11" r="3" fill="currentColor"/>
    </svg>
  ),
  triangle: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M11 3L20 19H2L11 3Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
}

function ServiceCard({ cluster, index }: {
  cluster: typeof SERVICE_CLUSTERS[number]
  index: number
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({ x: (y - 0.5) * -12, y: (x - 0.5) * 12 })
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
      <Link href={cluster.href}>
        <div
          ref={cardRef}
          onMouseMove={onMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={onMouseLeave}
          style={{
            background: 'var(--quantum-slate)',
            border: hovered ? '1px solid rgba(0,217,255,0.35)' : '1px solid var(--dark-matter)',
            borderRadius: 'var(--radius-lg)',
            padding: '28px',
            cursor: 'none',
            transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: hovered
              ? 'border-color 0.2s ease, box-shadow 0.2s ease'
              : 'border-color 0.3s ease, box-shadow 0.3s ease, transform 0.5s ease',
            boxShadow: hovered ? 'var(--glow-cyan)' : 'none',
            position: 'relative',
            overflow: 'hidden',
            willChange: 'transform',
          }}
        >
          {/* Glare overlay */}
          {hovered && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(0,217,255,0.06) 0%, transparent 60%)`,
                pointerEvents: 'none',
                borderRadius: 'inherit',
              }}
            />
          )}

          {/* Icon */}
          <div style={{
            color: 'var(--plasma-cyan)',
            marginBottom: '20px',
            display: 'inline-flex',
          }}>
            {ICONS[cluster.icon]}
          </div>

          {/* Cluster label */}
          <div style={{
            fontFamily: 'var(--font-label)',
            fontSize: '10px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: 'var(--ghost-text)',
            marginBottom: '8px',
          }}>
            {cluster.label}
          </div>

          {/* Headline */}
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '20px',
            fontWeight: 600,
            color: 'var(--pure-signal)',
            lineHeight: 1.2,
            marginBottom: '16px',
            letterSpacing: '-0.02em',
          }}>
            {cluster.headline}
          </h3>

          {/* Services list */}
          <ul style={{ listStyle: 'none', marginBottom: '24px' }}>
            {cluster.services.map((service) => (
              <li
                key={service}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  color: 'var(--muted-nebula)',
                  padding: '4px 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span style={{
                  width: '3px', height: '3px',
                  borderRadius: '50%',
                  background: 'var(--ghost-text)',
                  flexShrink: 0,
                }} />
                {service}
              </li>
            ))}
          </ul>

          {/* Footer: price + arrow */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 'auto',
          }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--plasma-cyan)',
            }}>
              From {cluster.startingFrom}
            </span>
            <motion.span
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ duration: 0.2 }}
              style={{ color: 'var(--plasma-cyan)', fontSize: '16px' }}
            >
              →
            </motion.span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function ServicesOverview() {
  return (
    <section className="section" style={{ background: 'var(--void)' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          style={{ marginBottom: '56px' }}
        >
          <motion.div variants={fadeUpVariant} custom={0}>
            <SectionLabel>What We Do</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUpVariant}
            custom={1}
            style={{
              fontSize: 'clamp(32px, 4vw, 52px)',
              maxWidth: '520px',
              marginBottom: '16px',
            }}
          >
            Four disciplines.
            <br />
            <span className="gradient-text">One studio.</span>
          </motion.h2>
          <motion.p
            variants={fadeUpVariant}
            custom={2}
            style={{ maxWidth: '440px', fontSize: '16px' }}
          >
            No handoff friction. No agency bloat. Just precise digital craft across every layer of your product.
          </motion.p>
        </motion.div>

        {/* 2×2 Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
          marginBottom: '48px',
        }}>
          {SERVICE_CLUSTERS.map((cluster, i) => (
            <ServiceCard key={cluster.id} cluster={cluster} index={i} />
          ))}
        </div>

        {/* Section CTA — Fitts, 2 max — Hick */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <Button variant="secondary" href="/services" size="lg">
            See All Services →
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
