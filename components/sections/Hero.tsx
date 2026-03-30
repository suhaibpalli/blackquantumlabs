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
      className="relative h-[100svh] min-h-[640px] flex items-center overflow-hidden bg-void"
    >
      {/* Three.js particles — subtle parallax layer */}
      <motion.div
        className="absolute inset-0"
        style={{ y: particleY }}
      >
        <HeroParticles />
      </motion.div>

      {/* Radial vignette — darkens edges so text pops */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_30%,var(--color-void)_100%)] z-[1] pointer-events-none"
      />

      {/* Bottom fade to next section */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-b from-transparent to-void z-[1] pointer-events-none"
      />

      {/* Hero content */}
      <motion.div
        className="container relative z-[2]"
        style={{ y: contentY, opacity: heroOpacity }}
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
          className="text-[clamp(52px,8vw,96px)] font-display font-bold leading-none tracking-[-0.03em] text-pure-signal mb-7"
        >
          {/* Line 1 */}
          <div className="overflow-hidden pb-1">
            <motion.span
              className="block"
              variants={lineVariant}
              initial="initial"
              animate="enter"
              custom={0}
            >
              We engineer
            </motion.span>
          </div>

          {/* Line 2 — contains the swapping word */}
          <div className="overflow-hidden pb-1">
            <motion.span
              className="block"
              variants={lineVariant}
              initial="initial"
              animate="enter"
              custom={1}
            >
              the{' '}
              <span
                className="inline-block relative min-w-[5ch] align-bottom"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={WORDS[wordIndex]}
                    initial={{ y: 40, opacity: 0, filter: 'blur(8px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -40, opacity: 0, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] as const }}
                    className="glitch-active inline-block relative gradient-text bg-gradient-to-r from-plasma-cyan to-quantum-violet"
                    data-text={WORDS[wordIndex]}
                  >
                    {WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.span>
          </div>

          {/* Line 3 */}
          <div className="overflow-hidden pb-1">
            <motion.span
              className="block"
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
          className="text-[clamp(15px,1.8vw,18px)] text-muted-nebula max-w-[480px] leading-[1.7] mb-10"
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
          className="flex gap-4 flex-wrap"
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
        className="absolute bottom-9 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] tracking-[0.12em] text-ghost-text uppercase">
          scroll
        </span>
        {/* Animated chevron */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-plasma-cyan"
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
