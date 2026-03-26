// components/sections/CTABanner.tsx
'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Button from '@/components/ui/Button'
import { fadeUpVariant, viewportOnce } from '@/lib/motion'

const HEADLINE_WORDS = ['The next', 'great product', 'starts with', 'one conversation.']

export default function CTABanner() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section
      ref={ref}
      style={{
        position: 'relative',
        padding: 'var(--s-10) 0',
        overflow: 'hidden',
        background: 'var(--deep-space)',
      }}
    >
      {/* Parallax dot grid */}
      <motion.div
        aria-hidden="true"
        className="dot-grid"
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-10%',
          right: '-10%',
          bottom: '-10%',
          opacity: 0.5,
          pointerEvents: 'none',
          y: bgY,
        }}
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '300px',
          background: 'radial-gradient(ellipse, rgba(0,217,255,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="container"
        style={{
          position: 'relative',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '40px',
        }}
      >
        {/* Staggered headline — character split feel */}
        <div>
          {HEADLINE_WORDS.map((word, i) => (
            <motion.div
              key={word}
              variants={fadeUpVariant}
              custom={i}
              initial="initial"
              whileInView="enter"
              viewport={viewportOnce}
              style={{ overflow: 'hidden' }}
            >
              <span style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(32px, 5vw, 64px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                color: i === 1 ? 'transparent' : 'var(--pure-signal)',
                background: i === 1
                  ? 'linear-gradient(135deg, #00D9FF, #7B2FFF)'
                  : undefined,
                WebkitBackgroundClip: i === 1 ? 'text' : undefined,
                WebkitTextFillColor: i === 1 ? 'transparent' : undefined,
                backgroundClip: i === 1 ? 'text' : undefined,
              }}>
                {word}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Sub-copy */}
        <motion.p
          variants={fadeUpVariant}
          custom={4}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          style={{
            maxWidth: '400px',
            fontSize: '16px',
            color: 'var(--muted-nebula)',
          }}
        >
          No long intake forms. No agency fluff.
          Just a direct conversation about what you need to build.
        </motion.p>

        {/* CTAs — 2 max, Hick */}
        <motion.div
          variants={fadeUpVariant}
          custom={5}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <Button variant="primary" href="/contact" size="lg">
            Start a Project →
          </Button>
          <Button variant="secondary" href="/work" size="lg">
            See Our Work ↗
          </Button>
        </motion.div>

        {/* Response time note */}
        <motion.p
          variants={fadeUpVariant}
          custom={6}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--ghost-text)',
            letterSpacing: '0.08em',
          }}
        >
          We reply within 72 hours. Usually much faster.
        </motion.p>
      </div>
    </section>
  )
}
