// components/sections/PricingContent.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

const TIERS = [
  {
    name: 'Foundation',
    price: '$499',
    period: 'starting',
    description: 'Perfect for MVPs, landing pages, and getting your idea off the ground.',
    services: ['Landing page', 'Business website (up to 5 pages)', 'Basic SEO setup', 'Mobile responsive', 'Contact form'],
    cta: 'Start with Foundation',
    href: '/contact?plan=foundation',
    accent: false,
  },
  {
    name: 'Growth',
    price: '$1,999',
    period: 'starting',
    description: 'Full product scope — web apps, mobile apps, or complex integrations.',
    services: ['Custom web/mobile app', 'UI/UX design included', 'API integrations', 'Auth & database', 'Performance optimized', '3 months post-launch support'],
    cta: 'Start with Growth',
    href: '/contact?plan=growth',
    accent: true,
    badge: 'Most popular',
  },
  {
    name: 'Studio',
    price: '$4,999',
    period: 'starting',
    description: 'Complete digital product — design system, full-stack build, and ongoing partnership.',
    services: ['Everything in Growth', 'Design system & tokens', 'AI/automation integration', 'Custom analytics dashboard', 'Monthly retainer (3 months)', 'Dedicated Slack channel'],
    cta: 'Start with Studio',
    href: '/contact?plan=studio',
    accent: false,
  },
]

const ADD_ONS = [
  { name: 'AI Chatbot Integration', price: '$499', description: 'Add an LLM-powered chatbot to any web product.' },
  { name: 'Performance Audit + Fix', price: '$299', description: 'Full Core Web Vitals audit with applied fixes.' },
  { name: 'Monthly Maintenance Retainer', price: '$199/mo', description: 'Ongoing updates, monitoring, and priority support.' },
  { name: 'Branding Package', price: '$299', description: 'Logo, color palette, typography, brand guidelines.' },
]

const FAQS = [
  { q: 'Are these fixed prices or estimates?', a: 'The "starting from" prices are real floors for standard scopes. After a discovery call, we give you a fixed price for your specific project. No hidden costs, no scope creep billed separately.' },
  { q: 'What if my project is smaller or larger than these tiers?', a: 'These tiers are reference points, not constraints. We price every project individually. A simple landing page might be $299. A complex enterprise system might be $20K+. The tier you choose just helps us understand your scope.' },
  { q: 'Do you offer payment plans?', a: 'Yes. Most projects are split across 3–4 milestones: start, design approval, beta launch, and final delivery. For larger projects, we can discuss additional flexibility.' },
  { q: 'What about ongoing costs after launch?', a: 'Hosting, domain, and third-party services (APIs, LLMs) are recurring costs that you pay directly. Our maintenance retainer is optional — you can cancel any month. We don\'t lock you in.' },
  { q: 'Do you work with startups on equity or revenue share?', a: 'Occasionally, for the right projects. If you\'re building something genuinely exciting and need a partner rather than a vendor, let\'s talk. We review these opportunities case by case.' },
]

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

export default function PricingContent() {
  return (
    <>
      <section className="pt-[140px] pb-s-9 bg-void relative overflow-hidden">
        <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-30 pointer-events-none" />
        <div className="container relative text-center">
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" animate="enter">
            <SectionLabel>Pricing</SectionLabel>
          </motion.div>
          <motion.h1
            variants={fadeUpVariant}
            custom={1}
            initial="initial"
            animate="enter"
            className="mb-s-3 max-w-[640px] mx-auto"
          >
            Transparent pricing.
            <br />
            <span className="gradient-text">No surprises.</span>
          </motion.h1>
          <motion.p
            variants={fadeUpVariant}
            custom={2}
            initial="initial"
            animate="enter"
            className="text-base max-w-[480px] mx-auto mb-s-6"
          >
            Every project is scoped individually after a discovery call. These tiers give you a clear starting point — not a ceiling.
          </motion.p>
        </div>
      </section>

      <section className="pb-s-9 bg-void">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-s-3 items-start">
            {TIERS.map((tier, i) => (
              <motion.div
                key={tier.name}
                variants={fadeUpVariant}
                custom={i}
                initial="initial"
                whileInView="enter"
                viewport={viewportOnce}
                className={`rounded-xl p-s-5 relative transition-all duration-200 ${
                  tier.accent 
                    ? 'bg-[rgba(0,217,255,0.04)] border border-[rgba(0,217,255,0.3)] shadow-glow-cyan' 
                    : 'bg-quantum-slate border border-border-card'
                }`}
              >
                {tier.badge && (
                  <div className="badge badge-cyan mb-s-3">
                    <span className="w-[5px] h-[5px] rounded-full bg-current inline-block" />
                    {tier.badge}
                  </div>
                )}

                <div className="font-display text-xl font-bold text-text-primary mb-s-1">
                  {tier.name}
                </div>
                <div className="flex items-baseline gap-s-1 mb-s-3">
                  <span className={`font-display text-[clamp(2.25rem,4vw,3rem)] font-bold tracking-tight ${
                    tier.accent ? 'text-plasma-cyan' : 'text-text-primary'
                  }`}>
                    {tier.price}
                  </span>
                  <span className="font-mono text-xs text-ghost-text tracking-wider">
                    {tier.period}
                  </span>
                </div>
                <p className="text-sm text-text-body leading-[1.65] mb-s-4 min-h-[48px]">
                  {tier.description}
                </p>

                <div className="border-t border-border-card pt-s-4 mb-s-4">
                  <ul className="list-none flex flex-col gap-s-2">
                    {tier.services.map(service => (
                      <li key={service} className="flex items-start gap-s-2 text-sm text-text-body">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 mt-[3px] text-signal-green">
                          <path d="M2 7L5.5 10.5L12 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={tier.accent ? 'primary' : 'secondary'}
                  href={tier.href}
                  size="md"
                  fullWidth
                >
                  {tier.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-deep-space">
        <div className="container">
          <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="mb-s-6"
          >
            <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>Add-ons</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} custom={1} className="text-[clamp(1.5rem,3vw,2rem)] mb-s-2">
              Extend your scope.
            </motion.h2>
            <motion.p variants={fadeUpVariant} custom={2} className="text-sm text-text-body max-w-[480px]">
              Bolt these onto any tier. Prices are fixed.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-s-3">
            {ADD_ONS.map((addon, i) => (
              <motion.div
                key={addon.name}
                variants={fadeUpVariant}
                custom={i}
                initial="initial"
                whileInView="enter"
                viewport={viewportOnce}
                className="card p-s-4"
              >
                <div className="font-display text-base font-semibold text-text-primary mb-s-1">
                  {addon.name}
                </div>
                <div className="font-mono text-base text-plasma-cyan mb-s-2">
                  From {addon.price}
                </div>
                <p className="text-sm text-text-body leading-[1.65]">
                  {addon.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-void">
        <div className="container max-w-[800px]">
          <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
            className="mb-s-6"
          >
            <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>Pricing FAQ</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} custom={1} className="text-[clamp(1.5rem,3vw,2rem)]">
              Questions about pricing.
            </motion.h2>
          </motion.div>
          <div>
            {FAQS.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep-space py-s-9 border-t border-border-card text-center">
        <div className="container">
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" whileInView="enter" viewport={viewportOnce}>
            <h2 className="text-[clamp(2.25rem,4vw,3rem)] mb-s-3">
              Not sure which tier fits?
            </h2>
            <p className="text-base text-text-body max-w-[400px] mx-auto mb-s-5">
              Book a free 30-minute call. We&apos;ll scope your project and give you a fixed price in writing.
            </p>
            <Button variant="primary" href="/contact" size="lg">
              Book a Discovery Call →
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}
