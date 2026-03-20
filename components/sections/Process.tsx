// components/sections/Process.tsx
'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import { PROCESS_STEPS } from '@/constants'
import { fadeUpVariant, viewportOnce } from '@/lib/motion'

export default function Process() {
  const lineRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(lineRef, { once: true, amount: 0.3 })

  return (
    <section
      className="section"
      style={{ background: 'var(--deep-space)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Dot grid background */}
      <div
        aria-hidden="true"
        className="dot-grid"
        style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }}
      />

      <div className="container" style={{ position: 'relative' }}>
        {/* Header */}
        <motion.div
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          style={{ marginBottom: '64px' }}
        >
          <motion.div variants={fadeUpVariant} custom={0}>
            <SectionLabel>How We Work</SectionLabel>
          </motion.div>
          <motion.h2 variants={fadeUpVariant} custom={1}
            style={{ fontSize: 'clamp(32px, 4vw, 52px)', maxWidth: '400px' }}
          >
            A process built for{' '}
            <span className="gradient-text">speed.</span>
          </motion.h2>
        </motion.div>

        {/* Steps — desktop horizontal, mobile vertical */}
        <div ref={lineRef} style={{ position: 'relative' }}>

          {/* Animated connecting line (desktop only) */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '28px',
              left: '14%',
              right: '14%',
              height: '1px',
              background: 'var(--dark-matter)',
              display: 'none',
            }}
            className="process-line-bg"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] as const, delay: 0.2 }}
            style={{
              position: 'absolute',
              top: '28px',
              left: '14%',
              right: '14%',
              height: '1px',
              background: 'linear-gradient(to right, var(--plasma-cyan), var(--quantum-violet))',
              transformOrigin: 'left',
              display: 'none',
            }}
            className="process-line"
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '24px',
            }}
            className="process-grid"
          >
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                variants={fadeUpVariant}
                initial="initial"
                whileInView="enter"
                viewport={viewportOnce}
                custom={i}
                style={{ position: 'relative' }}
              >
                {/* Step number bubble */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.18, duration: 0.4, ease: 'backOut' }}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    border: '1px solid var(--dark-matter)',
                    background: 'var(--quantum-slate)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    fontWeight: 500,
                    color: 'var(--plasma-cyan)',
                  }}>
                    {step.number}
                  </span>
                </motion.div>

                {/* Large background number — decorative */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '-16px',
                    left: '-8px',
                    fontFamily: 'var(--font-display)',
                    fontSize: '100px',
                    fontWeight: 800,
                    color: 'rgba(255,255,255,0.02)',
                    lineHeight: 1,
                    userSelect: 'none',
                    pointerEvents: 'none',
                  }}
                >
                  {step.number}
                </div>

                <h4 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '18px',
                  fontWeight: 600,
                  color: 'var(--pure-signal)',
                  marginBottom: '10px',
                  letterSpacing: '-0.02em',
                }}>
                  {step.label}
                </h4>
                <p style={{ fontSize: '14px', lineHeight: 1.65 }}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (min-width: 768px) {
          .process-line-bg, .process-line { display: block !important; }
        }
        @media (max-width: 767px) {
          .process-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </section>
  )
}
