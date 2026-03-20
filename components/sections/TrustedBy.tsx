// components/sections/TrustedBy.tsx
'use client'

import { motion } from 'framer-motion'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

const CLIENTS = [
  { name: 'TechVentures', sector: 'SaaS' },
  { name: 'Nexus Digital', sector: 'Agency' },
  { name: 'Apex Labs', sector: 'AI / ML' },
  { name: 'Stellarify', sector: 'EdTech' },
  { name: 'Buildright Co.', sector: 'DevTools' },
  { name: 'Orbit Systems', sector: 'FinTech' },
]

function ClientLogo({ name, sector, index }: { name: string; sector: string; index: number }) {
  return (
    <motion.div
      variants={fadeUpVariant}
      custom={index}
      initial="initial"
      whileInView="enter"
      viewport={viewportOnce}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        padding: 'var(--s-3) var(--s-4)',
        opacity: 0.5,
        transition: 'opacity 0.2s ease',
        cursor: 'default',
      }}
      whileHover={{ opacity: 1 }}
      aria-label={`${name} — ${sector}`}
    >
      <span style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'var(--text-lg)',
        fontWeight: 700,
        color: 'var(--star-white)',
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
      }}>
        {name}
      </span>
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '10px',
        color: 'var(--ghost-text)',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      }}>
        {sector}
      </span>
    </motion.div>
  )
}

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
            Trusted by founders and teams building what&apos;s next
          </motion.p>
        </motion.div>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 'var(--s-2)',
        }}>
          {CLIENTS.map((client, i) => (
            <ClientLogo key={client.name} {...client} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
