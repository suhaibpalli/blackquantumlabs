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
      className="relative py-s-10 overflow-hidden bg-deep-space"
    >
      {/* Parallax dot grid */}
      <motion.div
        aria-hidden="true"
        className="dot-grid absolute -inset-[10%] opacity-50 pointer-events-none"
        style={{ y: bgY }}
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse,rgba(0,217,255,0.06)_0%,transparent_70%)] pointer-events-none"
      />

      <div className="container relative text-center flex flex-col items-center gap-10">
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
              className="overflow-hidden"
            >
              <span className={`
                block font-display text-[clamp(32px,5vw,64px)] font-bold tracking-[-0.03em] leading-[1.1]
                ${i === 1 ? 'gradient-text bg-gradient-to-r from-plasma-cyan to-quantum-violet' : 'text-pure-signal'}
              `}>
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
          className="max-w-[400px] text-base text-muted-nebula"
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
          className="flex gap-4 flex-wrap justify-center"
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
          className="font-mono text-[11px] text-ghost-text tracking-[0.08em]"
        >
          We reply within 72 hours. Usually much faster.
        </motion.p>
      </div>
    </section>
  )
}
