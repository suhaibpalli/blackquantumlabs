// components/sections/TrustedBy.tsx
'use client'

import { motion } from 'framer-motion'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

const INDUSTRIES = [
  { name: 'SaaS & Startups' },
  { name: 'E-commerce' },
  { name: 'AI & Automation' },
  { name: 'EdTech' },
  { name: 'FinTech' },
  { name: 'Developer Tools' },
]

export default function TrustedBy() {
  return (
    <section style={{
      background: 'var(--void)',
      padding: 'var(--s-7) 0',
      borderBottom: '1px solid var(--border-card)',
    }}>
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          style={{ marginBottom: 'var(--s-5)' }}
        >
          <motion.p
            variants={fadeUpVariant}
            custom={0}
            style={{
              fontFamily: 'var(--font-label)',
              fontSize: '10px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--ghost-text)',
              textAlign: 'center',
              marginBottom: 'var(--s-4)',
            }}
          >
            Industries we build for
          </motion.p>
        </motion.div>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 'var(--s-2)',
        }}>
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry.name}
              variants={fadeUpVariant}
              custom={i}
              initial="initial"
              whileInView="enter"
              viewport={viewportOnce}
              style={{
                padding: 'var(--s-2) var(--s-4)',
                opacity: 0.5,
                transition: 'opacity 0.2s ease',
              }}
              whileHover={{ opacity: 1 }}
            >
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-lg)',
                fontWeight: 700,
                color: 'var(--star-white)',
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
              }}>
                {industry.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
