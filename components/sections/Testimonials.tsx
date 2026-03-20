// components/sections/Testimonials.tsx
'use client'

import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import { TESTIMONIALS } from '@/constants'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

const PLACEHOLDER = [
  { quote: 'Testimonial coming soon.', name: '—', role: 'Client', company: '' },
  { quote: 'Testimonial coming soon.', name: '—', role: 'Client', company: '' },
  { quote: 'Testimonial coming soon.', name: '—', role: 'Client', company: '' },
]

export default function Testimonials() {
  const items = TESTIMONIALS.length > 0 ? TESTIMONIALS : PLACEHOLDER
  const isEmpty = TESTIMONIALS.length === 0

  if (isEmpty) return null // Hide section entirely until real testimonials exist

  return (
    <section className="section" style={{ background: 'var(--deep-space)' }}>
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          style={{ marginBottom: '56px' }}
        >
          <motion.div variants={fadeUpVariant} custom={0}>
            <SectionLabel>What Clients Say</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUpVariant}
            custom={1}
            style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}
          >
            Don&apos;t take our word for it.
          </motion.h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
        }}>
          {items.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUpVariant}
              custom={i}
              initial="initial"
              whileInView="enter"
              viewport={viewportOnce}
              style={{
                background: 'var(--quantum-slate)',
                border: '1px solid var(--dark-matter)',
                borderRadius: 'var(--radius-lg)',
                padding: '32px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
            >
              {/* Quote mark */}
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '48px',
                lineHeight: 1,
                color: 'var(--plasma-cyan)',
                opacity: 0.3,
                marginBottom: '-8px',
              }}>
                &quot;
              </div>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                color: 'var(--star-white)',
                lineHeight: 1.7,
                fontStyle: 'italic',
                flex: 1,
              }}>
                {t.quote}
              </p>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--pure-signal)',
                }}>
                  {t.name}
                </div>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '12px',
                  color: 'var(--ghost-text)',
                  marginTop: '2px',
                }}>
                  {t.role}{t.company ? `, ${t.company}` : ''}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
