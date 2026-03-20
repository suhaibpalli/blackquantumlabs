// components/sections/PricingContent.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import Footer from '@/components/layout/Footer'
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

export default function PricingContent() {
  return (
    <>
      <section style={{
        paddingTop: '140px',
        paddingBottom: 'var(--s-9)',
        background: 'var(--void)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div aria-hidden="true" className="dot-grid" style={{
          position: 'absolute', inset: 0, opacity: 0.3, pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" animate="enter">
            <SectionLabel>Pricing</SectionLabel>
          </motion.div>
          <motion.h1
            variants={fadeUpVariant}
            custom={1}
            initial="initial"
            animate="enter"
            style={{ marginBottom: 'var(--s-3)', maxWidth: '640px', margin: '0 auto var(--s-3)' }}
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
            style={{ fontSize: 'var(--text-base)', maxWidth: '480px', margin: '0 auto var(--s-6)' }}
          >
            Every project is scoped individually after a discovery call. These tiers give you a clear starting point — not a ceiling.
          </motion.p>
        </div>
      </section>

      <section style={{ paddingBottom: 'var(--s-9)', background: 'var(--void)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--s-3)',
            alignItems: 'start',
          }}
            className="pricing-grid"
          >
            {TIERS.map((tier, i) => (
              <motion.div
                key={tier.name}
                variants={fadeUpVariant}
                custom={i}
                initial="initial"
                whileInView="enter"
                viewport={viewportOnce}
                style={{
                  background: tier.accent ? 'rgba(0,217,255,0.04)' : 'var(--quantum-slate)',
                  border: tier.accent ? '1px solid rgba(0,217,255,0.3)' : '1px solid var(--border-card)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--s-5)',
                  position: 'relative',
                  boxShadow: tier.accent ? 'var(--glow-cyan)' : 'none',
                }}
              >
                {tier.badge && (
                  <div className="badge badge-cyan" style={{ marginBottom: 'var(--s-3)' }}>
                    <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
                    {tier.badge}
                  </div>
                )}

                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-xl)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: 'var(--s-1)',
                }}>
                  {tier.name}
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 'var(--s-1)',
                  marginBottom: 'var(--s-3)',
                }}>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(var(--text-2xl), 4vw, var(--text-3xl))',
                    fontWeight: 700,
                    color: tier.accent ? 'var(--plasma-cyan)' : 'var(--text-primary)',
                    letterSpacing: '-0.03em',
                  }}>
                    {tier.price}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--ghost-text)',
                    letterSpacing: '0.06em',
                  }}>
                    {tier.period}
                  </span>
                </div>
                <p style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-body)',
                  lineHeight: 1.65,
                  marginBottom: 'var(--s-4)',
                  minHeight: '48px',
                }}>
                  {tier.description}
                </p>

                <div style={{ borderTop: '1px solid var(--border-card)', paddingTop: 'var(--s-4)', marginBottom: 'var(--s-4)' }}>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--s-2)' }}>
                    {tier.services.map(service => (
                      <li key={service} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 'var(--s-2)',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--text-body)',
                      }}>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: '3px', color: 'var(--signal-green)' }}>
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

        <style>{`
          @media (max-width: 1023px) {
            .pricing-grid {
              grid-template-columns: 1fr !important;
              max-width: 480px;
              margin: 0 auto;
            }
          }
        `}</style>
      </section>

      <section className="section" style={{ background: 'var(--deep-space)' }}>
        <div className="container">
          <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ marginBottom: 'var(--s-6)' }}
          >
            <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>Add-ons</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} custom={1} style={{ fontSize: 'clamp(var(--text-xl), 3vw, var(--text-2xl))', marginBottom: 'var(--s-2)' }}>
              Extend your scope.
            </motion.h2>
            <motion.p variants={fadeUpVariant} custom={2} style={{ fontSize: 'var(--text-sm)', color: 'var(--text-body)', maxWidth: '480px' }}>
              Bolt these onto any tier. Prices are fixed.
            </motion.p>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--s-3)',
          }}>
            {ADD_ONS.map((addon, i) => (
              <motion.div
                key={addon.name}
                variants={fadeUpVariant}
                custom={i}
                initial="initial"
                whileInView="enter"
                viewport={viewportOnce}
                className="card"
                style={{ padding: 'var(--s-4)' }}
              >
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-base)',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginBottom: 'var(--s-1)',
                }}>
                  {addon.name}
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-base)',
                  color: 'var(--plasma-cyan)',
                  marginBottom: 'var(--s-2)',
                }}>
                  From {addon.price}
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-body)', lineHeight: 1.65 }}>
                  {addon.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--void)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <motion.div variants={staggerContainer} initial="initial" whileInView="enter" viewport={viewportOnce}
            style={{ marginBottom: 'var(--s-6)' }}
          >
            <motion.div variants={fadeUpVariant} custom={0}><SectionLabel>Pricing FAQ</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} custom={1} style={{ fontSize: 'clamp(var(--text-xl), 3vw, var(--text-2xl))' }}>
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

      <section style={{
        background: 'var(--deep-space)',
        padding: 'var(--s-9) 0',
        borderTop: '1px solid var(--border-card)',
        textAlign: 'center',
      }}>
        <div className="container">
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" whileInView="enter" viewport={viewportOnce}>
            <h2 style={{ fontSize: 'clamp(var(--text-2xl), 4vw, var(--text-3xl))', marginBottom: 'var(--s-3)' }}>
              Not sure which tier fits?
            </h2>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--text-body)', maxWidth: '400px', margin: '0 auto var(--s-5)' }}>
              Book a free 30-minute call. We&apos;ll scope your project and give you a fixed price in writing.
            </p>
            <Button variant="primary" href="/contact" size="lg">
              Book a Discovery Call →
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  )
}
