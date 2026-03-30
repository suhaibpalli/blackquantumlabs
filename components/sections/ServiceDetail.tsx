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
      className={`grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-s-4 items-center p-s-4 transition-all duration-200 cursor-none relative rounded-md border ${
        hovered ? 'bg-quantum-slate border-[rgba(0,217,255,0.2)]' : 'bg-transparent border-transparent'
      }`}
    >
      {service.popular && (
        <div className="badge badge-green absolute top-4 right-[120px]">
          <span className="w-[5px] h-[5px] rounded-full bg-current inline-block" />
          Popular
        </div>
      )}

      <div>
        <div className={`font-display text-lg font-semibold transition-colors duration-200 mb-s-1 ${
          hovered ? 'text-text-primary' : 'text-star-white'
        }`}>
          {service.name}
        </div>
        <div className="text-sm text-text-body mb-s-2">
          {service.description}
        </div>
        <div className="flex gap-[6px] flex-wrap">
          {service.deliverables.map(d => (
            <span key={d} className="badge">{d}</span>
          ))}
        </div>
      </div>

      <div className="text-right shrink-0">
        <div className="font-mono text-base font-medium text-plasma-cyan whitespace-nowrap">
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
      className="border-b border-border-card"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-s-4 bg-transparent border-none cursor-none text-left gap-s-3"
      >
        <span className={`font-display text-base font-semibold transition-colors duration-200 ${
          open ? 'text-text-primary' : 'text-star-white'
        }`}>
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
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="text-sm text-text-body leading-[1.75] pb-s-4 max-w-[640px]">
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
      <section className="pt-[140px] pb-s-8 bg-void relative overflow-hidden">
        <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-30 pointer-events-none" />
        <div className="container relative">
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
              className="flex items-start gap-s-4 mb-s-4"
            >
              <div className="w-16 h-16 rounded-lg bg-[rgba(0,217,255,0.08)] border border-[rgba(0,217,255,0.2)] flex items-center justify-center text-plasma-cyan shrink-0">
                {CLUSTER_ICONS[clusterId]}
              </div>
              <div>
                <h1 className="mb-s-2 whitespace-pre-line">
                  {lines.map((line, i) => (
                    <span key={i} className="block">
                      {i === 1 ? <span className="gradient-text">{line}</span> : line}
                    </span>
                  ))}
                </h1>
                <p className="text-base max-w-[560px]">
                  {subheadline}
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeUpVariant} custom={2}
              className="flex gap-s-2 flex-wrap"
            >
              {otherClusters.map(c => (
                <Link key={c.href} href={c.href} className="text-ghost-text border border-border-card px-4 py-2 rounded-full transition-all duration-200 font-label text-[11px] font-semibold uppercase tracking-widest no-underline hover:border-[rgba(0,217,255,0.3)] hover:text-plasma-cyan">
                  {c.label}
                </Link>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section bg-deep-space">
        <div className="container max-w-[900px]">
          <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="mb-s-6"
          >
            <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>Pricing</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} custom={1} className="text-[clamp(1.5rem,3vw,2rem)] mb-s-3">
              Clear pricing. No surprises.
            </motion.h2>
          </motion.div>

          <div className="border border-border-card rounded-lg overflow-hidden">
            {services.map((service, i) => (
              <ServiceRow key={service.name} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="section bg-void">
          <div className="container max-w-[800px]">
            <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
              className="mb-s-6"
            >
              <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>FAQ</SectionLabel></motion.div>
              <motion.h2 variants={fadeUpVariant} custom={1} className="text-[clamp(1.5rem,3vw,2rem)]">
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

      <section className="bg-deep-space py-s-8 border-t border-border-card">
        <div className="container flex items-center justify-between flex-wrap gap-s-4">
          <div>
            <p className="font-display text-xl font-semibold text-text-primary mb-1">
              Ready to get started?
            </p>
            <p className="text-sm text-ghost-text">
              Most projects start with a free 30-minute discovery call.
            </p>
          </div>
          <div className="flex gap-s-2 flex-wrap">
            <Button variant="primary" href="/contact" size="lg">Start a Project →</Button>
            <Button variant="secondary" href="/services" size="lg">All Services</Button>
          </div>
        </div>
      </section>
    </>
  )
}
    </>
  )
}
