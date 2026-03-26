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
      <section style={{
        paddingTop: '140px',
        paddingBottom: 'var(--s-9)',
        background: 'var(--void)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div aria-hidden="true" className="dot-grid" style={{
          position: 'absolute', inset: 0, opacity: 0.3, pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', maxWidth: '820px' }}>
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" animate="enter">
            <SectionLabel>About</SectionLabel>
          </motion.div>

          {/* Manifesto */}
          <motion.p
            variants={fadeUpVariant}
            custom={1}
            initial="initial"
            animate="enter"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 4vw, 52px)',
              fontWeight: 700,
              color: '#F0F0FA',
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              marginBottom: '40px',
            }}
          >
            Most agencies are built to look big.
            We&apos;re built to{' '}
            <span className="gradient-text">work well.</span>
          </motion.p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="enter"
            style={{ maxWidth: '600px' }}
          >
            <motion.p variants={fadeUpVariant} custom={2}
              style={{ fontSize: '17px', lineHeight: 1.8, marginBottom: '24px', color: 'var(--star-white)' }}
            >
              Black Quantum Labs is a precision digital studio based in Chennai, India.
              We build web products, mobile apps, and AI-powered systems for startups and businesses worldwide.
            </motion.p>
            <motion.p variants={fadeUpVariant} custom={3}
              style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--muted-nebula)' }}
            >
              We started BQL because we were tired of the same agency playbook — oversell the pitch, underdeliver the product,
              disappear after launch. We do the opposite. Small team, direct communication, and a genuine obsession with
              shipping things that work.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Anonymous team framing */}
      <section style={{ background: 'var(--deep-space)', padding: 'var(--s-9) 0' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" whileInView="enter" viewport={viewportOnce}>
            <SectionLabel>The Studio</SectionLabel>
          </motion.div>
          <motion.h2 variants={fadeUpVariant} custom={1} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', marginBottom: '24px' }}
          >
            We work without faces.
            <br />
            <span className="gradient-text">By design.</span>
          </motion.h2>
          <motion.p variants={fadeUpVariant} custom={2} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ fontSize: '16px', lineHeight: 1.8, marginBottom: '20px', color: 'var(--star-white)' }}
          >
            The people behind BQL operate anonymously on purpose.
            We believe the work should be the loudest thing in the room — not our LinkedIn profiles.
          </motion.p>
          <motion.p variants={fadeUpVariant} custom={3} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ fontSize: '15px', lineHeight: 1.8, color: 'var(--muted-nebula)' }}
          >
            When you work with BQL, you work with a small, focused team of engineers and designers who care deeply
            about what they ship. We pull in specialists as projects require — always the right skill, never unnecessary overhead.
          </motion.p>
        </div>
      </section>

      {/* Values — 4 cards */}
      <section className="section" style={{ background: 'var(--void)' }}>
        <div className="container">
          <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ marginBottom: '48px' }}
          >
            <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>Values</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} custom={1}
              style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
            >
              What we stand for.
            </motion.h2>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px',
          }}>
            {VALUES.map((v, i) => (
              <motion.div
                key={v.name}
                variants={fadeUpVariant}
                custom={i}
                initial="initial"
                whileInView="enter"
                viewport={viewportOnce}
                style={{
                  background: 'var(--quantum-slate)',
                  border: '1px solid var(--dark-matter)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '28px',
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '18px',
                  color: 'var(--plasma-cyan)',
                  marginBottom: '16px',
                }}>
                  {v.icon}
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '18px',
                  fontWeight: 600,
              color: 'var(--pure-signal)',
                  marginBottom: '8px',
                }}>
                  {v.name}
                </div>
                <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'var(--muted-nebula)' }}>
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: 'var(--deep-space)',
        padding: 'var(--s-8) 0',
        borderTop: '1px solid var(--dark-matter)',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 600, color: 'var(--pure-signal)', marginBottom: '4px' }}>
              Work with us.
            </p>
            <p style={{ fontSize: '14px', color: 'var(--muted-nebula)' }}>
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
