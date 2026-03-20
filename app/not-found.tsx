// app/not-found.tsx
'use client'

import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { fadeUpVariant } from '@/lib/motion'

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--void)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,217,255,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ textAlign: 'center', position: 'relative' }}>
        <motion.div
          variants={fadeUpVariant}
          custom={0}
          initial="initial"
          animate="enter"
          style={{ marginBottom: 'var(--s-5)' }}
        >
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--signal-green)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 'var(--s-3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--s-1)',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--signal-green)', display: 'inline-block' }} />
            404 — Page not found
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(var(--text-4xl), 10vw, 140px)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            marginBottom: 'var(--s-4)',
          }}>
            Lost in
            <br />
            <span className="gradient-text">the void.</span>
          </h1>

          <p style={{
            fontSize: 'var(--text-base)',
            color: 'var(--text-body)',
            maxWidth: '400px',
            margin: '0 auto var(--s-6)',
            lineHeight: 1.7,
          }}>
            This page doesn&apos;t exist — or it was moved. Let&apos;s get you back somewhere useful.
          </p>

          <div style={{
            display: 'flex',
            gap: 'var(--s-2)',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}>
            <Button variant="primary" href="/" size="lg">
              ← Back to Home
            </Button>
            <Button variant="secondary" href="/contact" size="lg">
              Report an issue
            </Button>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          custom={1}
          initial="initial"
          animate="enter"
        >
          <p style={{
            fontFamily: 'var(--font-label)',
            fontSize: '10px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--ghost-text)',
            marginBottom: 'var(--s-4)',
          }}>
            Popular pages
          </p>
          <div style={{ display: 'flex', gap: 'var(--s-2)', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { label: 'Services', href: '/services' },
              { label: 'Work', href: '/work' },
              { label: 'About', href: '/about' },
              { label: 'Pricing', href: '/pricing' },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="badge"
                style={{
                  color: 'var(--muted-nebula)',
                  border: '1px solid var(--border-card)',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-full)',
                  transition: 'all 0.2s',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
