// components/sections/AboutPage.tsx
'use client'

import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { SITE } from '@/constants'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

const VALUES = [
  { icon: '◉', name: 'Precision', description: 'We sweat the small things. Pixel-perfect, logic-tight, edge-case-ready.' },
  { icon: '◈', name: 'Transparency', description: 'No hidden costs. No vague timelines. You always know where things stand.' },
  { icon: '⬡', name: 'Craft', description: 'We don\'t shortcut. Every line of code and every design decision is intentional.' },
  { icon: '↗', name: 'Speed', description: 'We ship. Tight sprints, fast iterations, no months of silence.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero / Manifesto */}
      <section className="pt-[140px] pb-s-9 bg-void relative overflow-hidden">
        <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-30 pointer-events-none" />

        <div className="container relative max-w-[820px]">
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" animate="enter">
            <SectionLabel>About</SectionLabel>
          </motion.div>

          {/* Manifesto */}
          <motion.p
            variants={fadeUpVariant}
            custom={1}
            initial="initial"
            animate="enter"
            className="font-display text-[clamp(28px,4vw,52px)] font-bold text-pure-signal leading-[1.15] tracking-[-0.025em] mb-10"
          >
            Most agencies are built to look big.
            We&apos;re built to{' '}
            <span className="gradient-text">work well.</span>
          </motion.p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="enter"
            className="max-w-[600px]"
          >
            <motion.p variants={fadeUpVariant} custom={2}
              className="text-[17px] leading-[1.8] mb-6 text-star-white"
            >
              Black Quantum Labs is a precision digital studio based in Chennai, India.
              We build web products, mobile apps, and AI-powered systems for startups and businesses worldwide.
            </motion.p>
            <motion.p variants={fadeUpVariant} custom={3}
              className="text-base leading-[1.8] text-muted-nebula"
            >
              We started BQL because we were tired of the same agency playbook — oversell the pitch, underdeliver the product,
              disappear after launch. We do the opposite. Small team, direct communication, and a genuine obsession with
              shipping things that work.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Anonymous team framing */}
      <section className="bg-deep-space py-s-9">
        <div className="container max-w-[720px]">
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" whileInView="enter" viewport={viewportOnce}>
            <SectionLabel>The Studio</SectionLabel>
          </motion.div>
          <motion.h2 variants={fadeUpVariant} custom={1} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="text-[clamp(28px,3.5vw,44px)] mb-6"
          >
            We work without faces.
            <br />
            <span className="gradient-text">By design.</span>
          </motion.h2>
          <motion.p variants={fadeUpVariant} custom={2} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="text-base leading-[1.8] mb-5 text-star-white"
          >
            The people behind BQL operate anonymously on purpose.
            We believe the work should be the loudest thing in the room — not our LinkedIn profiles.
          </motion.p>
          <motion.p variants={fadeUpVariant} custom={3} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="text-[15px] leading-[1.8] text-muted-nebula"
          >
            When you work with BQL, you work with a small, focused team of engineers and designers who care deeply
            about what they ship. We pull in specialists as projects require — always the right skill, never unnecessary overhead.
          </motion.p>
        </div>
      </section>

      {/* Values — 4 cards */}
      <section className="section bg-void">
        <div className="container">
          <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="mb-12"
          >
            <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>Values</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} custom={1}
              className="text-[clamp(28px,3.5vw,44px)]"
            >
              What we stand for.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.name}
                variants={fadeUpVariant}
                custom={i}
                initial="initial"
                whileInView="enter"
                viewport={viewportOnce}
                className="bg-quantum-slate border border-dark-matter rounded-lg p-7"
              >
                <div className="font-mono text-[18px] text-plasma-cyan mb-4">
                  {v.icon}
                </div>
                <div className="font-display text-[18px] font-semibold text-pure-signal mb-2">
                  {v.name}
                </div>
                <p className="text-[14px] leading-[1.65] text-muted-nebula">
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-deep-space py-s-8 border-t border-dark-matter">
        <div className="container flex items-center justify-between flex-wrap gap-6">
          <div>
            <p className="font-display text-[22px] font-semibold text-pure-signal mb-1">
              Work with us.
            </p>
            <p className="text-[14px] text-muted-nebula">
              {SITE.email} · {SITE.location}
            </p>
          </div>
          <Button variant="primary" href="/contact" size="lg">
            Start a Project →
          </Button>
        </div>
      </section>
    </>
  )
}
