// components/sections/ServicesPage.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { SERVICE_CLUSTERS } from '@/constants'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'
import { cn } from '@/lib/utils'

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
      className={cn(
        "grid grid-cols-[1fr_auto] gap-4 items-center px-6 py-5 rounded-md transition-all duration-200 cursor-none relative border",
        hovered ? "bg-quantum-slate border-[rgba(0,217,255,0.2)]" : "bg-transparent border-transparent"
      )}
    >
      {service.popular && (
        <div className="absolute top-5 right-[100px] font-mono text-[9px] text-signal-green tracking-[0.1em] uppercase flex items-center gap-[5px]">
          <span className="w-[5px] h-[5px] rounded-full bg-signal-green inline-block" />
          Popular
        </div>
      )}

      <div>
        <div className={cn(
          "font-display text-[16px] font-semibold mb-1 transition-colors duration-200",
          hovered ? "text-pure-signal" : "text-star-white"
        )}>
          {service.name}
        </div>
        <div className="text-[13px] text-muted-nebula mb-2">
          {service.description}
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {service.deliverables.map(d => (
            <span key={d} className="font-mono text-[10px] text-ghost-text bg-deep-space border border-dark-matter rounded-[4px] px-[7px] py-[2px]">
              {d}
            </span>
          ))}
        </div>
      </div>

      <div className="text-right shrink-0">
        <div className="font-mono text-[14px] font-medium text-plasma-cyan whitespace-nowrap">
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
      className="border-b border-dark-matter"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 bg-transparent border-none cursor-none text-left gap-4"
      >
        <span className={cn(
          "font-display text-[16px] font-semibold transition-colors duration-200",
          open ? "text-pure-signal" : "text-star-white"
        )}>
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-plasma-cyan text-[20px] shrink-0 leading-none"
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
            className="overflow-hidden"
          >
              <p className="text-[14px] text-muted-nebula leading-[1.75] pb-5 max-w-[640px]">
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
      <section className="pt-[140px] pb-s-8 bg-void">
        <div className="container">
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" animate="enter">
            <SectionLabel>Services</SectionLabel>
          </motion.div>
          <motion.h1 variants={fadeUpVariant} custom={1} initial="initial" animate="enter"
            className="max-w-[640px] mb-5"
          >
            Everything your product needs.
            <br />
            <span className="gradient-text">Nothing it doesn&apos;t.</span>
          </motion.h1>
          <motion.p variants={fadeUpVariant} custom={2} initial="initial" animate="enter"
            className="max-w-[480px] text-base mb-10"
          >
            Four disciplines. One studio. No handoff friction, no agency bloat — just precise digital craft.
          </motion.p>
          <motion.div variants={fadeUpVariant} custom={3} initial="initial" animate="enter"
            className="flex gap-3 flex-wrap"
          >
            {SERVICE_CLUSTERS.map(c => (
              <Link key={c.id} href={c.href} className="font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-nebula border border-dark-matter px-4 py-2 rounded-full transition-all duration-200">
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
          className={cn(
            "section",
            ci % 2 === 0 ? "bg-void" : "bg-deep-space"
          )}
        >
          <div className="container">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="enter"
              viewport={viewportOnce}
              className="mb-10"
            >
              <motion.div variants={fadeUpVariant} custom={0}>
                <SectionLabel>{cluster.label}</SectionLabel>
              </motion.div>
              <motion.h2 variants={fadeUpVariant} custom={1}
                className="text-[clamp(28px,3.5vw,44px)] max-w-[480px]"
              >
                {cluster.headline}
              </motion.h2>
            </motion.div>

            <div className="border border-dark-matter rounded-lg overflow-hidden">
              {(FULL_SERVICES[cluster.id] || []).map((service, si) => (
                <motion.div
                  key={service.name}
                  variants={fadeUpVariant}
                  custom={si}
                  initial="initial"
                  whileInView="enter"
                  viewport={viewportOnce}
                  className={cn(
                    si < (FULL_SERVICES[cluster.id].length - 1) ? "border-b border-dark-matter" : "border-b-0"
                  )}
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
              className="mt-s-4 text-right"
            >
              <Link href={cluster.href} className="font-label text-[12px] font-semibold text-plasma-cyan tracking-[0.06em] uppercase transition-opacity duration-200">
                Explore {cluster.label} →
              </Link>
            </motion.div>
          </div>
        </section>
      ))}

      {/* FAQ */}
      <section className="section bg-void">
        <div className="container max-w-[800px]">
          <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="mb-12"
          >
            <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>FAQ</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} custom={1}
              className="text-[clamp(28px,3.5vw,44px)]"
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
      <section className="bg-deep-space py-s-9 border-t border-dark-matter">
        <div className="container text-center">
          <motion.h2 variants={fadeUpVariant} custom={0} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="mb-4 text-[clamp(28px,4vw,52px)]"
          >
            Ready to build something?
          </motion.h2>
          <motion.p variants={fadeUpVariant} custom={1} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="mb-9 max-w-[400px] mx-auto"
          >
            Tell us what you need. We&apos;ll scope it, price it, and ship it.
          </motion.p>
          <motion.div variants={fadeUpVariant} custom={2} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="flex gap-3 justify-center flex-wrap"
          >
            <Button variant="primary" href="/contact" size="lg">Start a Project →</Button>
            <Button variant="secondary" href="/work" size="lg">See Our Work ↗</Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}
