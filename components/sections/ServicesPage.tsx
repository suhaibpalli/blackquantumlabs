// components/sections/ServicesPage.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { SERVICE_CLUSTERS } from '@/constants'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

const FULL_SERVICES: Record<string, {
  name: string
  description: string
  deliverables: string[]
  from: string
  popular?: boolean
}[]> = {
  product: [
    { name: 'Landing Page', description: 'Fast, conversion-optimised single-page site.', deliverables: ['Design', 'Dev', 'CMS', 'Deploy'], from: '$499' },
    { name: 'Business Website', description: 'Multi-page site with full brand expression.', deliverables: ['Design system', 'Dev', 'SEO', 'Deploy'], from: '$999', popular: true },
    { name: 'Web App / SaaS', description: 'Full-stack product with auth, DB, and dashboard.', deliverables: ['Architecture', 'Full-stack dev', 'Testing'], from: '$2,999' },
    { name: 'Mobile App', description: 'Cross-platform iOS and Android application.', deliverables: ['UX', 'React Native dev', 'App store submit'], from: '$1,999' },
    { name: 'E-commerce Store', description: 'Shopify or custom storefront, payment-ready.', deliverables: ['Design', 'Dev', 'Payment', 'Products'], from: '$999' },
  ],
  design: [
    { name: 'UI/UX Design', description: 'Wireframes, prototypes, and full UI system.', deliverables: ['Research', 'Wireframes', 'Hi-fi designs', 'Prototype'], from: '$499', popular: true },
    { name: 'Brand Identity', description: 'Logo, colours, typography, and brand guidelines.', deliverables: ['Logo', 'Palette', 'Type system', 'Guidelines'], from: '$299' },
    { name: 'Design System', description: 'Reusable component library for your product.', deliverables: ['Tokens', 'Components', 'Documentation'], from: '$799' },
  ],
  intelligence: [
    { name: 'AI Chatbot', description: 'Conversational interface powered by LLMs.', deliverables: ['Design', 'Integration', 'Training', 'Deploy'], from: '$499', popular: true },
    { name: 'AI Integration', description: 'Add AI to your existing product or workflow.', deliverables: ['Audit', 'Integration', 'Testing'], from: '$799' },
    { name: 'Automation Workflow', description: 'Connect tools, eliminate manual tasks.', deliverables: ['Mapping', 'Build', 'Testing', 'Docs'], from: '$299' },
    { name: 'API Development', description: 'REST or GraphQL APIs, documented and tested.', deliverables: ['Design', 'Dev', 'Docs', 'Auth'], from: '$599' },
  ],
  infrastructure: [
    { name: 'Cloud Setup', description: 'AWS/GCP/Vercel infrastructure for your product.', deliverables: ['Architecture', 'Setup', 'CI/CD', 'Monitoring'], from: '$399' },
    { name: 'Performance Audit', description: 'Diagnose and fix Core Web Vitals issues.', deliverables: ['Audit report', 'Fixes', 'Before/after'], from: '$299', popular: true },
    { name: 'Monthly Retainer', description: 'Ongoing maintenance, updates, and support.', deliverables: ['Bug fixes', 'Updates', 'Monitoring', 'Reports'], from: '$199/mo' },
    { name: 'DevOps Consulting', description: 'CI/CD pipelines, Docker, deployment strategy.', deliverables: ['Strategy', 'Implementation', 'Docs'], from: '$499' },
  ],
}

const FAQ = [
  {
    q: 'How does pricing work for custom projects?',
    a: 'The "starting from" prices are floors for simple scopes. Every project is quoted individually after a discovery call where we understand your specific needs, timeline, and complexity. No surprises — you get a fixed price before we start.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes, fully. Most of our clients are international. We work async across timezones and accept payments in USD/EUR via Wise and Payoneer. We\'re remote-first by design.',
  },
  {
    q: 'What does the process look like end-to-end?',
    a: 'Discovery → Design → Build → Launch. We start with a scoping call, align on deliverables and timeline, then work in tight sprints with regular check-ins. You\'re never waiting weeks without an update.',
  },
  {
    q: 'Do you offer ongoing support after launch?',
    a: 'Yes — our maintenance retainer covers bug fixes, updates, monitoring, and priority support. You can add it to any project. Month-to-month, no lock-in.',
  },
  {
    q: 'Can you work with our existing team or codebase?',
    a: 'Absolutely. We frequently embed into existing teams, take over live codebases, or work alongside in-house developers. We document everything and write clean, handoff-ready code.',
  },
]

function ServiceRow({ service }: { service: typeof FULL_SERVICES['product'][number] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: '16px',
        alignItems: 'center',
        padding: '20px 24px',
        background: hovered ? 'var(--quantum-slate)' : 'transparent',
        border: hovered ? '1px solid rgba(0,217,255,0.2)' : '1px solid transparent',
        borderRadius: 'var(--radius-md)',
        transition: 'all 0.2s ease',
        cursor: 'none',
        position: 'relative',
      }}
    >
      {service.popular && (
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '100px',
          fontFamily: 'var(--font-mono)',
          fontSize: '9px',
          color: 'var(--signal-green)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
        }}>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--signal-green)', display: 'inline-block' }} />
          Popular
        </div>
      )}

      <div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '16px',
          fontWeight: 600,
          color: hovered ? 'var(--pure-signal)' : 'var(--star-white)',
          marginBottom: '4px',
          transition: 'color 0.2s',
        }}>
          {service.name}
        </div>
        <div style={{
          fontSize: '13px',
          color: 'var(--muted-nebula)',
          marginBottom: '8px',
        }}>
          {service.description}
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {service.deliverables.map(d => (
            <span key={d} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              color: 'var(--ghost-text)',
              background: 'var(--deep-space)',
              border: '1px solid var(--dark-matter)',
              borderRadius: '4px',
              padding: '2px 7px',
            }}>
              {d}
            </span>
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '14px',
          fontWeight: 500,
          color: 'var(--plasma-cyan)',
          whiteSpace: 'nowrap',
        }}>
          From {service.from}
        </div>
      </div>
    </div>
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
      style={{
        borderBottom: '1px solid var(--dark-matter)',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 0',
          background: 'none',
          border: 'none',
          cursor: 'none',
          textAlign: 'left',
          gap: '16px',
        }}
      >
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '16px',
          fontWeight: 600,
          color: open ? 'var(--pure-signal)' : 'var(--star-white)',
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
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }}
            style={{ overflow: 'hidden' }}
          >
              <p style={{
              fontSize: '14px',
              color: 'var(--muted-nebula)',
              lineHeight: 1.75,
              paddingBottom: '20px',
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

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: '140px', paddingBottom: 'var(--s-8)', background: 'var(--void)' }}>
        <div className="container">
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" animate="enter">
            <SectionLabel>Services</SectionLabel>
          </motion.div>
          <motion.h1 variants={fadeUpVariant} custom={1} initial="initial" animate="enter"
            style={{ maxWidth: '640px', marginBottom: '20px' }}
          >
            Everything your product needs.
            <br />
            <span className="gradient-text">Nothing it doesn&apos;t.</span>
          </motion.h1>
          <motion.p variants={fadeUpVariant} custom={2} initial="initial" animate="enter"
            style={{ maxWidth: '480px', fontSize: '16px', marginBottom: '40px' }}
          >
            Four disciplines. One studio. No handoff friction, no agency bloat — just precise digital craft.
          </motion.p>
          <motion.div variants={fadeUpVariant} custom={3} initial="initial" animate="enter"
            style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
          >
            {SERVICE_CLUSTERS.map(c => (
              <Link key={c.id} href={c.href} style={{
                fontFamily: 'var(--font-label)',
                fontSize: '11px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--muted-nebula)',
                border: '1px solid var(--dark-matter)',
                padding: '8px 16px',
                borderRadius: '100px',
                transition: 'all 0.2s',
              }}>
                {c.label}
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Service clusters */}
      {SERVICE_CLUSTERS.map((cluster, ci) => (
        <section
          key={cluster.id}
          id={cluster.id}
          className="section"
          style={{ background: ci % 2 === 0 ? 'var(--void)' : 'var(--deep-space)' }}
        >
          <div className="container">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="enter"
              viewport={viewportOnce}
              style={{ marginBottom: '40px' }}
            >
              <motion.div variants={fadeUpVariant} custom={0}>
                <SectionLabel>{cluster.label}</SectionLabel>
              </motion.div>
              <motion.h2 variants={fadeUpVariant} custom={1}
                style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', maxWidth: '480px' }}
              >
                {cluster.headline}
              </motion.h2>
            </motion.div>

            <div style={{
              border: '1px solid var(--dark-matter)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
            }}>
              {(FULL_SERVICES[cluster.id] || []).map((service, si) => (
                <motion.div
                  key={service.name}
                  variants={fadeUpVariant}
                  custom={si}
                  initial="initial"
                  whileInView="enter"
                  viewport={viewportOnce}
                  style={{ borderBottom: si < (FULL_SERVICES[cluster.id].length - 1) ? '1px solid var(--dark-matter)' : 'none' }}
                >
                  <ServiceRow service={service} />
                </motion.div>
              ))}
            </div>

            <motion.div
              variants={fadeUpVariant}
              custom={5}
              initial="initial"
              whileInView="enter"
              viewport={viewportOnce}
              style={{ marginTop: 'var(--s-4)', textAlign: 'right' }}
            >
              <Link href={cluster.href} style={{
                fontFamily: 'var(--font-label)',
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--plasma-cyan)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                transition: 'opacity 0.2s',
              }}>
                Explore {cluster.label} →
              </Link>
            </motion.div>
          </div>
        </section>
      ))}

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--void)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ marginBottom: '48px' }}
          >
            <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>FAQ</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} custom={1}
              style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
            >
              Questions we always get.
            </motion.h2>
          </motion.div>

          <div>
            {FAQ.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: 'var(--deep-space)',
        padding: 'var(--s-9) 0',
        borderTop: '1px solid var(--dark-matter)',
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.h2 variants={fadeUpVariant} custom={0} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ marginBottom: '16px', fontSize: 'clamp(28px, 4vw, 52px)' }}
          >
            Ready to build something?
          </motion.h2>
          <motion.p variants={fadeUpVariant} custom={1} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ marginBottom: '36px', maxWidth: '400px', margin: '0 auto 36px' }}
          >
            Tell us what you need. We&apos;ll scope it, price it, and ship it.
          </motion.p>
          <motion.div variants={fadeUpVariant} custom={2} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Button variant="primary" href="/contact" size="lg">Start a Project →</Button>
            <Button variant="secondary" href="/work" size="lg">See Our Work ↗</Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}
