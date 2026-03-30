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
      className="section bg-deep-space relative overflow-hidden"
    >
      {/* Dot grid background */}
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-0 opacity-40 pointer-events-none"
      />

      <div className="container relative">
        {/* Header */}
        <motion.div
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          className="mb-16"
        >
          <motion.div variants={fadeUpVariant} custom={0}>
            <SectionLabel>How We Work</SectionLabel>
          </motion.div>
          <motion.h2 variants={fadeUpVariant} custom={1}
            className="text-[clamp(32px,4vw,52px)] max-w-[400px]"
          >
            A process built for{' '}
            <span className="gradient-text">speed.</span>
          </motion.h2>
        </motion.div>

        {/* Steps — desktop horizontal, mobile vertical */}
        <div ref={lineRef} className="relative">

          {/* Animated connecting line (desktop only) */}
          <div
            aria-hidden="true"
            className="process-line-bg absolute top-7 left-[14%] right-[14%] h-[1px] bg-dark-matter hidden md:block"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] as const, delay: 0.2 }}
            className="process-line absolute top-7 left-[14%] right-[14%] h-[1px] bg-gradient-to-r from-plasma-cyan to-quantum-violet origin-left hidden md:block"
          />

          <div
            className="process-grid grid grid-cols-1 md:grid-cols-4 gap-9 md:gap-6"
          >
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                variants={fadeUpVariant}
                initial="initial"
                whileInView="enter"
                viewport={viewportOnce}
                custom={i}
                className="relative"
              >
                {/* Step number bubble */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.18, duration: 0.4, ease: 'backOut' }}
                  className="w-12 h-12 rounded-full border border-dark-matter bg-quantum-slate flex items-center justify-center mb-5 relative z-[1]"
                >
                  <span className="font-mono text-[12px] font-medium text-plasma-cyan">
                    {step.number}
                  </span>
                </motion.div>

                {/* Large background number — decorative */}
                <div
                  aria-hidden="true"
                  className="absolute -top-4 -left-2 font-display text-[100px] font-extrabold text-[rgba(255,255,255,0.02)] leading-none select-none pointer-events-none"
                >
                  {step.number}
                </div>

                <h4 className="font-display text-[18px] font-semibold text-pure-signal mb-2.5 tracking-[-0.02em]">
                  {step.label}
                </h4>
                <p className="text-[14px] leading-[1.65]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
