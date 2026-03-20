'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import Button from '@/components/ui/Button'
import SectionLabel from '@/components/ui/SectionLabel'
import { SITE } from '@/constants'

// Dynamic import — Three.js must never run on server
const HeroParticles = dynamic(() => import('@/components/three/HeroParticles'), {
  ssr: false,
  loading: () => null,
})

const WORDS = ['digital', 'impossible', 'unknown']
const WORD_INTERVAL = 2800 // ms per word

// Line-reveal variant: text slides up from behind a mask
const lineVariant = {
  initial: { y: '110%', opacity: 0 },
  enter: (i: number) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.75,
      ease: [0.76, 0, 0.24, 1] as const,
      delay: 0.3 + i * 0.12,
    },
  }),
}

const fadeUpVariant = {
  initial: { opacity: 0, y: 20, filter: 'blur(6px)' },
  enter: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1] as const,
      delay: 0.7 + i * 0.1,
    },
  }),
}

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const containerRef = useRef<HTMLElement>(null)

  const { scrollY } = useScroll()
  // Parallax: content drifts up slightly as you scroll
  const contentY = useTransform(scrollY, [0, 600], [0, -60])
  const particleY = useTransform(scrollY, [0, 600], [0, -30])
  // Fade out hero on scroll
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])

  // Start word swap after entrance animation completes
  useEffect(() => {
    const delay = setTimeout(() => setHasStarted(true), 1400)
    return () => clearTimeout(delay)
  }, [])

  useEffect(() => {
    if (!hasStarted) return
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % WORDS.length)
    }, WORD_INTERVAL)
    return () => clearInterval(interval)
  }, [hasStarted])

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        height: '100svh',
        minHeight: '640px',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'var(--void)',
      }}
    >
      {/* Three.js particles — subtle parallax layer */}
      <motion.div
        style={{ position: 'absolute', inset: 0, y: particleY }}
      >
        <HeroParticles />
      </motion.div>

      {/* Radial vignette — darkens edges so text pops */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 70% at 50% 50%, transparent 30%, var(--void) 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Bottom fade to next section */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '200px',
          background: 'linear-gradient(to bottom, transparent, var(--void))',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Hero content */}
      <motion.div
        className="container"
        style={{ position: 'relative', zIndex: 2, y: contentY, opacity: heroOpacity }}
      >
        {/* Section label */}
        <motion.div
          variants={fadeUpVariant}
          initial="initial"
          animate="enter"
          custom={0}
        >
          <SectionLabel>
            {SITE.location} · Digital Studio
          </SectionLabel>
        </motion.div>

        {/* Headline — 3 lines, each masked and revealed */}
        <h1
          style={{
            fontSize: 'clamp(52px, 8vw, 96px)',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            color: 'var(--pure-signal)',
            marginBottom: '28px',
          }}
        >
          {/* Line 1 */}
          <div style={{ overflow: 'hidden', paddingBottom: '4px' }}>
            <motion.span
              style={{ display: 'block' }}
              variants={lineVariant}
              initial="initial"
              animate="enter"
              custom={0}
            >
              We engineer
            </motion.span>
          </div>

          {/* Line 2 — contains the swapping word */}
          <div style={{ overflow: 'hidden', paddingBottom: '4px' }}>
            <motion.span
              style={{ display: 'block' }}
              variants={lineVariant}
              initial="initial"
              animate="enter"
              custom={1}
            >
              the{' '}
              <span
                style={{
                  display: 'inline-block',
                  position: 'relative',
                  minWidth: '5ch',
                  verticalAlign: 'bottom',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={WORDS[wordIndex]}
                    initial={{ y: 40, opacity: 0, filter: 'blur(8px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -40, opacity: 0, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] as const }}
                    className="glitch-active"
                    data-text={WORDS[wordIndex]}
                    style={{
                      display: 'inline-block',
                      position: 'relative',
                      background: 'linear-gradient(135deg, #00D9FF, #7B2FFF)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.span>
          </div>

          {/* Line 3 */}
          <div style={{ overflow: 'hidden', paddingBottom: '4px' }}>
            <motion.span
              style={{ display: 'block' }}
              variants={lineVariant}
              initial="initial"
              animate="enter"
              custom={2}
            >
              unknown.
            </motion.span>
          </div>
        </h1>

        {/* Subline */}
        <motion.p
          variants={fadeUpVariant}
          initial="initial"
          animate="enter"
          custom={1}
          style={{
            fontSize: 'clamp(15px, 1.8vw, 18px)',
            color: 'var(--muted-nebula)',
            maxWidth: '480px',
            lineHeight: 1.7,
            marginBottom: '40px',
          }}
        >
          Full-service digital products for startups and businesses worldwide.
          From concept to launch — web, mobile, AI, and everything between.
        </motion.p>

        {/* CTAs — exactly 2, Hick's Law */}
        <motion.div
          variants={fadeUpVariant}
          initial="initial"
          animate="enter"
          custom={2}
          style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}
        >
          <Button variant="secondary" href="/work" size="lg">
            See Our Work ↗
          </Button>
          <Button variant="primary" href="/contact" size="lg">
            Start a Project →
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '36px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '10px',
          letterSpacing: '0.12em',
          color: 'var(--ghost-text)',
          textTransform: 'uppercase',
        }}>
          scroll
        </span>
        {/* Animated chevron */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ color: 'var(--plasma-cyan)' }}
        >
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
            <path
              d="M1 1L7 7L13 1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
