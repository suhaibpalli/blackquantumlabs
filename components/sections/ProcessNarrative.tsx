// components/sections/ProcessNarrative.tsx
'use client'

import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { fadeUpVariant, viewportOnce } from '@/lib/motion'

const STEPS = [
  {
    number: '01',
    label: 'Discover',
    headline: 'We ask the questions\nothers skip.',
    body: 'Most projects fail not in build — but in assumption. Before writing a single line, we spend time understanding your users, your market, and the real problem you\'re solving. We map flows, audit competitors, and challenge your brief until we\'re both confident in the direction.',
    detail: 'Discovery workshop · Stakeholder interviews · Competitive audit · User flow mapping · Scope definition',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M19 19L25 25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.3"/>
      </svg>
    ),
  },
  {
    number: '02',
    label: 'Design',
    headline: 'Fast prototypes.\nNo surprises at handoff.',
    body: 'We work in iterative cycles — wireframes to high-fi, low-fi to prototype. Every design decision is grounded in your users and your goals. By the time we hand off for development, the vision is locked, the edge cases are mapped, and the team is aligned.',
    detail: 'Wireframes · High-fidelity designs · Interactive prototypes · Design system · Handoff package',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="3" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="16" y="3" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="3" y="16" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M19 19.5h6M22.5 16v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: '03',
    label: 'Build',
    headline: 'Shipped in sprints.\nNot quarters.',
    body: 'We build in focused 2-week sprints with a fixed scope. You get weekly demos, not radio silence. Code is clean, tested, and production-ready. We use the right tool for every job — not the trendy one, not the familiar one.',
    detail: 'Agile sprints · CI/CD pipeline · Automated testing · Performance optimization · Documentation',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 8l-3 3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 8l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 5l-8 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: '04',
    label: 'Launch',
    headline: 'We don\'t disappear\nafter go-live.',
    body: 'Launch day isn\'t the end — it\'s the beginning of the feedback loop. We stay available for post-launch support, iterate based on real user data, and offer maintenance retainers so your product keeps getting better. We\'re in it for the long run.',
    detail: 'Deployment · Monitoring · Post-launch support · Performance tracking · Maintenance retainer',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L4 10v8l10 7 10-7v-8L14 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M14 14v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="14" cy="10" r="2" fill="currentColor" opacity="0.4"/>
      </svg>
    ),
  },
]

function StepContent({
  step,
  isActive,
  index,
}: {
  step: (typeof STEPS)[number]
  isActive: boolean
  index: number
}) {
  return (
    <motion.div
      data-step={index}
      variants={fadeUpVariant}
      custom={0}
      initial="initial"
      whileInView="enter"
      viewport={viewportOnce}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'var(--s-8)',
        alignItems: 'center',
        padding: 'var(--s-9) 0',
        opacity: isActive ? 1 : 0.3,
        transition: 'opacity 0.6s ease',
      }}
      className="step-content"
    >
      <div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--s-3)',
          marginBottom: 'var(--s-4)',
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--quantum-slate)',
            border: '1px solid var(--border-card)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--plasma-cyan)',
            flexShrink: 0,
          }}>
            {step.icon}
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--plasma-cyan)',
            letterSpacing: '0.1em',
          }}>
            {step.number}
          </div>
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(var(--text-2xl), 3vw, var(--text-3xl))',
          fontWeight: 700,
          color: 'var(--text-primary)',
          lineHeight: 1.15,
          letterSpacing: '-0.025em',
          marginBottom: 'var(--s-3)',
          whiteSpace: 'pre-line',
        }}>
          {step.headline}
        </h3>

        <p style={{
          fontSize: 'var(--text-base)',
          color: 'var(--text-body)',
          lineHeight: 1.75,
          marginBottom: 'var(--s-4)',
          maxWidth: '440px',
        }}>
          {step.body}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-1)', maxWidth: '480px' }}>
          {step.detail.split(' · ').map(item => (
            <span key={item} className="badge">{item}</span>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          height: '320px',
          background: 'var(--deep-space)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-card)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '120px',
          fontWeight: 800,
          color: 'rgba(0,217,255,0.04)',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}>
          {step.number}
        </div>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,217,255,0.06) 0%, transparent 70%)',
        }} />
      </div>

      <style>{`
        @media (max-width: 767px) {
          .step-content {
            grid-template-columns: 1fr !important;
          }
          .step-content > div:last-child {
            height: 200px !important;
          }
        }
      `}</style>
    </motion.div>
  )
}

export default function ProcessNarrative() {
  const containerRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const els = Array.from(container.querySelectorAll('[data-step]'))

    const observers = els.map((el, i) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStep(i)
          }
        },
        { rootMargin: '-30% 0px -30% 0px', threshold: 0 }
      )
      observer.observe(el)
      return observer
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <section
      ref={containerRef}
      style={{
        background: 'var(--void)',
        position: 'relative',
      }}
    >
      <div className="container">
        <motion.div
          variants={fadeUpVariant}
          custom={0}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: 'var(--s-7)',
            flexWrap: 'wrap',
            gap: 'var(--s-4)',
          }}
        >
          <div>
            <SectionLabel>How We Work</SectionLabel>
            <h2 style={{
              fontSize: 'clamp(var(--text-2xl), 4vw, var(--text-4xl))',
              maxWidth: '480px',
            }}>
              A process built for{' '}
              <span className="gradient-text">precision.</span>
            </h2>
          </div>
          <p style={{
            fontSize: 'var(--text-base)',
            color: 'var(--text-body)',
            maxWidth: '360px',
            lineHeight: 1.7,
          }}>
            Scroll through how we take a project from first conversation to lasting product.
          </p>
        </motion.div>

        {STEPS.map((step, i) => (
          <StepContent key={step.number} step={step} isActive={activeStep === i} index={i} />
        ))}

        <div style={{
          borderTop: '1px solid var(--border-card)',
          paddingTop: 'var(--s-7)',
          marginTop: 'var(--s-4)',
          textAlign: 'center',
        }}>
          <motion.div
            variants={fadeUpVariant}
            custom={0}
            initial="initial"
            whileInView="enter"
            viewport={viewportOnce}
          >
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(var(--text-xl), 3vw, var(--text-2xl))',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: 'var(--s-3)',
            }}>
              Ready to start the process?
            </p>
            <div style={{ display: 'flex', gap: 'var(--s-2)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button variant="primary" href="/contact" size="lg">
                Start a Project →
              </Button>
              <Button variant="secondary" href="/services" size="lg">
                See All Services
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
