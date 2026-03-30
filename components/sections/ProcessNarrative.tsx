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
      className={`grid grid-cols-1 md:grid-cols-2 gap-s-8 items-center py-s-9 transition-opacity duration-700 ease-in-out ${
        isActive ? 'opacity-100' : 'opacity-30'
      }`}
    >
      <div>
        <div className="flex items-center gap-s-3 mb-s-4">
          <div className="w-12 h-12 rounded-md bg-quantum-slate border border-border-card flex items-center justify-center text-plasma-cyan shrink-0">
            {step.icon}
          </div>
          <div className="font-mono text-xs text-plasma-cyan tracking-widest">
            {step.number}
          </div>
        </div>

        <h3 className="font-display text-[clamp(2.25rem,3vw,3rem)] font-bold text-text-primary leading-[1.15] tracking-tight mb-s-3 whitespace-pre-line">
          {step.headline}
        </h3>

        <p className="text-base text-text-body leading-[1.75] mb-s-4 max-w-[440px]">
          {step.body}
        </p>

        <div className="flex flex-wrap gap-s-1 max-w-[480px]">
          {step.detail.split(' · ').map(item => (
            <span key={item} className="badge">{item}</span>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative h-[200px] md:h-[320px] bg-deep-space rounded-lg border border-border-card overflow-hidden flex items-center justify-center"
      >
        <div className="font-display text-[120px] font-extrabold text-[rgba(0,217,255,0.04)] leading-none select-none pointer-events-none">
          {step.number}
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(0,217,255,0.06)_0%,transparent_70%)]" />
      </div>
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
      className="bg-void relative"
    >
      <div className="container">
        <motion.div
          variants={fadeUpVariant}
          custom={0}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          className="flex items-end justify-between mb-s-7 flex-wrap gap-s-4"
        >
          <div>
            <SectionLabel>How We Work</SectionLabel>
            <h2 className="text-[clamp(2.25rem,4vw,3.75rem)] max-w-[480px]">
              A process built for{' '}
              <span className="gradient-text">precision.</span>
            </h2>
          </div>
          <p className="text-base text-text-body max-w-[360px] leading-[1.7]">
            Scroll through how we take a project from first conversation to lasting product.
          </p>
        </motion.div>

        {STEPS.map((step, i) => (
          <StepContent key={step.number} step={step} isActive={activeStep === i} index={i} />
        ))}

        <div className="border-t border-border-card pt-s-7 mt-s-4 text-center">
          <motion.div
            variants={fadeUpVariant}
            custom={0}
            initial="initial"
            whileInView="enter"
            viewport={viewportOnce}
          >
            <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-text-primary mb-s-3">
              Ready to start the process?
            </p>
            <div className="flex gap-s-2 justify-center flex-wrap">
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
