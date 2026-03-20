// components/sections/StatsBar.tsx
'use client'

import { motion } from 'framer-motion'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { fadeUpVariant, viewportOnce } from '@/lib/motion'

const STATS = [
  { value: 12, suffix: '+', label: 'Projects shipped' },
  { value: 4, suffix: '', label: 'Disciplines' },
  { value: 100, suffix: '%', label: 'Remote delivery' },
  { value: 3, suffix: ' continents', label: 'Global reach' },
]

export default function StatsBar() {
  return (
    <section style={{
      background: 'var(--deep-space)',
      borderTop: '1px solid var(--border-card)',
      borderBottom: '1px solid var(--border-card)',
      padding: 'var(--s-7) 0',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 'var(--s-4)',
        }}
          className="stats-grid"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariant}
              custom={i}
              initial="initial"
              whileInView="enter"
              viewport={viewportOnce}
              style={{
                textAlign: 'center',
                padding: 'var(--s-3)',
                position: 'relative',
              }}
            >
              {i > 0 && (
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '1px',
                    height: '40px',
                    background: 'var(--border-card)',
                  }}
                  className="stat-divider"
                />
              )}
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(var(--text-2xl), 4vw, var(--text-4xl))',
                fontWeight: 700,
                color: 'var(--plasma-cyan)',
                lineHeight: 1,
                marginBottom: 'var(--s-1)',
                letterSpacing: '-0.03em',
              }}>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  duration={1800}
                />
              </div>
              <div style={{
                fontFamily: 'var(--font-label)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--ghost-text)',
              }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .stat-divider { display: none !important; }
        }
      `}</style>
    </section>
  )
}
