// components/sections/ServiceDetail.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

interface ServiceItem {
  name: string
  description: string
  deliverables: string[]
  from: string
  popular?: boolean
}

interface ServiceDetailProps {
  clusterId: string
  clusterLabel: string
  icon: React.ReactNode
  headline: string
  subheadline: string
  services: ServiceItem[]
  faqs: { q: string; a: string }[]
  otherClusters: { label: string; href: string }[]
}

const CLUSTER_ICONS: Record<string, React.ReactNode> = {
  product: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M16 3L29 10v12L16 29 3 22V10L16 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M16 16v13M3 10l13 6 13-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  design: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M16 3L29 16 16 29 3 16 16 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <circle cx="16" cy="16" r="4" fill="currentColor" opacity="0.4"/>
    </svg>
  ),
  intelligence: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="16" cy="16" r="5" fill="currentColor" opacity="0.4"/>
      <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  infrastructure: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M16 4L29 12v12L16 28 3 24V12L16 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M16 16v12M3 12l13 4 13-4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
}

function ServiceRow({ service, index }: { service: ServiceItem; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      variants={fadeUpVariant}
      custom={index}
      initial="initial"
      whileInView="enter"
      viewport={viewportOnce}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: 'var(--s-4)',
        alignItems: 'center',
        padding: 'var(--s-4)',
        background: hovered ? 'var(--quantum-slate)' : 'transparent',
        border: hovered ? '1px solid rgba(0,217,255,0.2)' : '1px solid transparent',
        borderRadius: 'var(--radius-md)',
        transition: 'all 0.2s ease',
        cursor: 'none',
        position: 'relative',
      }}
    >
      {service.popular && (
        <div className="badge badge-green" style={{ position: 'absolute', top: '16px', right: '120px' }}>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
          Popular
        </div>
      )}

      <div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-lg)',
          fontWeight: 600,
          color: hovered ? 'var(--text-primary)' : 'var(--star-white)',
          marginBottom: 'var(--s-1)',
          transition: 'color 0.2s',
        }}>
          {service.name}
        </div>
        <div style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--text-body)',
          marginBottom: 'var(--s-2)',
        }}>
          {service.description}
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {service.deliverables.map(d => (
            <span key={d} className="badge">{d}</span>
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-base)',
          fontWeight: 500,
          color: 'var(--plasma-cyan)',
          whiteSpace: 'nowrap',
        }}>
          From {service.from}
        </div>
      </div>
    </motion.div>
  )
}

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      variants={fadeUpVariant}
      custom={index}
      initial="initial"
      whileInView="enter"
      viewport={viewportOnce}
      style={{ borderBottom: '1px solid var(--border-card)' }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'var(--s-4) 0',
          background: 'none',
          border: 'none',
          cursor: 'none',
          textAlign: 'left',
          gap: 'var(--s-3)',
        }}
      >
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-base)',
          fontWeight: 600,
          color: open ? 'var(--text-primary)' : 'var(--star-white)',
          transition: 'color 0.2s',
        }}>
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ color: 'var(--plasma-cyan)', fontSize: '20px', flexShrink: 0, lineHeight: 1 }}
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--text-body)',
              lineHeight: 1.75,
              paddingBottom: 'var(--s-4)',
              maxWidth: '640px',
            }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function ServiceDetail({
  clusterId,
  clusterLabel,
  headline,
  subheadline,
  services,
  faqs,
  otherClusters,
}: ServiceDetailProps) {
  const lines = headline.split('\n')

  return (
    <>
      <section style={{
        paddingTop: '140px',
        paddingBottom: 'var(--s-8)',
        background: 'var(--void)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div aria-hidden="true" className="dot-grid" style={{
          position: 'absolute', inset: 0, opacity: 0.3, pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative' }}>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="enter"
          >
            <motion.div variants={fadeUpVariant} custom={0}>
              <SectionLabel>{clusterLabel}</SectionLabel>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              custom={1}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 'var(--s-4)',
                marginBottom: 'var(--s-4)',
              }}
            >
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: 'var(--radius-lg)',
                background: 'rgba(0,217,255,0.08)',
                border: '1px solid rgba(0,217,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--plasma-cyan)',
                flexShrink: 0,
              }}>
                {CLUSTER_ICONS[clusterId]}
              </div>
              <div>
                <h1 style={{ marginBottom: 'var(--s-2)', whiteSpace: 'pre-line' }}>
                  {lines.map((line, i) => (
                    <span key={i} style={{ display: 'block' }}>
                      {i === 1 ? <span className="gradient-text">{line}</span> : line}
                    </span>
                  ))}
                </h1>
                <p style={{ fontSize: 'var(--text-base)', maxWidth: '560px' }}>
                  {subheadline}
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeUpVariant} custom={2}
              style={{ display: 'flex', gap: 'var(--s-2)', flexWrap: 'wrap' }}
            >
              {otherClusters.map(c => (
                <Link key={c.href} href={c.href} style={{
                  color: 'var(--ghost-text)',
                  border: '1px solid var(--border-card)',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-full)',
                  transition: 'all 0.2s',
                  fontFamily: 'var(--font-label)',
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  textDecoration: 'none',
                }}>
                  {c.label}
                </Link>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--deep-space)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ marginBottom: 'var(--s-6)' }}
          >
            <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>Pricing</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} custom={1} style={{ fontSize: 'clamp(var(--text-xl), 3vw, var(--text-2xl))', marginBottom: 'var(--s-3)' }}>
              Clear pricing. No surprises.
            </motion.h2>
          </motion.div>

          <div style={{
            border: '1px solid var(--border-card)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
          }}>
            {services.map((service, i) => (
              <ServiceRow key={service.name} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="section" style={{ background: 'var(--void)' }}>
          <div className="container" style={{ maxWidth: '800px' }}>
            <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
              style={{ marginBottom: 'var(--s-6)' }}
            >
              <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>FAQ</SectionLabel></motion.div>
              <motion.h2 variants={fadeUpVariant} custom={1} style={{ fontSize: 'clamp(var(--text-xl), 3vw, var(--text-2xl))' }}>
                Common questions.
              </motion.h2>
            </motion.div>
            <div>
              {faqs.map((item, i) => (
                <FAQItem key={i} q={item.q} a={item.a} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section style={{
        background: 'var(--deep-space)',
        padding: 'var(--s-8) 0',
        borderTop: '1px solid var(--border-card)',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--s-4)' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
              Ready to get started?
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ghost-text)' }}>
              Most projects start with a free 30-minute discovery call.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--s-2)', flexWrap: 'wrap' }}>
            <Button variant="primary" href="/contact" size="lg">Start a Project →</Button>
            <Button variant="secondary" href="/services" size="lg">All Services</Button>
          </div>
        </div>
      </section>
    </>
  )
}
