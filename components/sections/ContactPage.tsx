// components/sections/ContactPage.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { SITE } from '@/constants'
import { fadeUpVariant } from '@/lib/motion'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

type Step = 1 | 2
type SuccessState = 'idle' | 'loading' | 'success' | 'error'

const BUDGET_OPTIONS = ['< $500', '$500 – $2K', '$2K – $10K', '$10K+', 'Not sure yet']
const SERVICE_OPTIONS = ['Web Design & Dev', 'Mobile App', 'SaaS / Product', 'UI/UX Design', 'AI / Automation', 'Branding', 'DevOps / Cloud', 'Other']
const HEARD_OPTIONS = ['Google', 'LinkedIn', 'Twitter / X', 'Upwork / Fiverr', 'Referral', 'Other']

const inputClasses = "w-full bg-quantum-slate border border-dark-matter rounded-md px-4 py-3 font-body text-sm text-pure-signal outline-none transition-all duration-200 placeholder:text-ghost-text focus:border-[rgba(0,217,255,0.5)] focus:shadow-[0_0_0_3px_rgba(0,217,255,0.06)]"
const labelClasses = "font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-nebula mb-2 block"

export default function ContactPage() {
  const [step, setStep] = useState<Step>(1)
  const [status, setStatus] = useState<SuccessState>('idle')
  const [focused, setFocused] = useState<string | null>(null)

  const [form, setForm] = useState({
    name: '', email: '', company: '',
    service: '', budget: '', message: '', heard: '',
  })

  const set = (field: string, value: string) => setForm(f => ({ ...f, [field]: value }))

  const handleSubmit = async () => {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) setStatus('success')
      else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <section className="min-h-screen flex items-center justify-center bg-void">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-[480px] px-6"
        >
          {/* Animated checkmark */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4, ease: 'backOut' }}
            className="w-16 h-16 rounded-full border-2 border-signal-green flex items-center justify-center mx-auto mb-8"
          >
            <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
              <motion.path
                d="M2 9L9 16L22 2"
                stroke="#00FFB2"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              />
            </svg>
          </motion.div>

          <h2 className="font-display text-[clamp(28px,4vw,44px)] text-pure-signal">
            You&apos;re in the queue.
          </h2>
          <p className="text-muted-nebula text-[15px] leading-[1.7] mb-9">
            We&apos;ve received your message and will respond within{' '}
            <span className="text-plasma-cyan font-semibold">72 hours</span>.
            Usually much faster.
          </p>
          <Button variant="secondary" href="/" size="lg">
            ← Back to home
          </Button>
        </motion.div>
      </section>
    )
  }

  return (
    <section className="pt-[120px] pb-s-9 bg-void min-h-screen">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-12 md:gap-20 items-start">
          {/* Left — Form */}
          <div>
            <motion.div variants={fadeUpVariant} custom={0} initial="initial" animate="enter">
              <SectionLabel>Contact</SectionLabel>
            </motion.div>
            <motion.h1 variants={fadeUpVariant} custom={1} initial="initial" animate="enter"
              className="text-[clamp(32px,5vw,56px)] mb-2"
            >
              Let&apos;s build
              <br />
              <span className="gradient-text">something real.</span>
            </motion.h1>
            <motion.p variants={fadeUpVariant} custom={2} initial="initial" animate="enter"
               className="text-[15px] text-muted-nebula mb-12"
            >
              No long intake forms. Just tell us what you need.
            </motion.p>

            {/* Step indicator — Zeigarnik */}
            <motion.div
              variants={fadeUpVariant}
              custom={3}
              initial="initial"
              animate="enter"
              className="flex items-center gap-3 mb-9"
            >
                  {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={cn(
                    "w-6 h-6 rounded-full border flex items-center justify-center font-mono text-[10px] transition-all duration-300",
                    step >= s ? "border-plasma-cyan text-plasma-cyan" : "border-dark-matter text-ghost-text",
                    step > s ? "bg-plasma-cyan text-void" : "transparent"
                  )}>
                    {step > s ? '✓' : s}
                  </div>
                  <span className={cn(
                    "font-mono text-[10px] tracking-[0.06em] transition-colors duration-300",
                    step >= s ? "text-muted-nebula" : "text-ghost-text"
                  )}>
                    {s === 1 ? 'About you' : 'Your project'}
                  </span>
                  {s < 2 && (
                    <div className={cn(
                      "w-8 h-px transition-colors duration-300",
                      step > s ? "bg-plasma-cyan" : "bg-dark-matter"
                    )} />
                  )}
                </div>
              ))}
            </motion.div>

            {/* Form steps */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-5"
                >
                  <div>
                    <label className={labelClasses}>Your name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => set('name', e.target.value)}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      placeholder="Alex Chen"
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label className={labelClasses}>Email address *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => set('email', e.target.value)}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      placeholder="alex@company.com"
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label className={labelClasses}>Company / Project name</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => set('company', e.target.value)}
                      onFocus={() => setFocused('company')}
                      onBlur={() => setFocused(null)}
                      placeholder="Acme Inc."
                      className={inputClasses}
                    />
                  </div>

                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setStep(2)}
                    disabled={!form.name || !form.email}
                  >
                    Continue →
                  </Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-5"
                >
                  {/* Service selector */}
                  <div>
                    <label className={labelClasses}>What do you need?</label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map(opt => (
                        <button
                          key={opt}
                          onClick={() => set('service', opt)}
                          className={cn(
                            "font-label text-[11px] font-semibold uppercase tracking-[0.06em] px-3.5 py-2 rounded-lg border cursor-none transition-all duration-200",
                            form.service === opt 
                              ? "border-[rgba(0,217,255,0.5)] bg-[rgba(0,217,255,0.08)] text-plasma-cyan" 
                              : "border-dark-matter bg-quantum-slate text-muted-nebula"
                          )}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className={labelClasses}>Estimated budget</label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_OPTIONS.map(opt => (
                        <button
                          key={opt}
                          onClick={() => set('budget', opt)}
                          className={cn(
                            "font-mono text-[12px] px-3.5 py-2 rounded-lg border cursor-none transition-all duration-200",
                            form.budget === opt 
                              ? "border-[rgba(0,217,255,0.5)] bg-[rgba(0,217,255,0.08)] text-plasma-cyan" 
                              : "border-dark-matter bg-quantum-slate text-muted-nebula"
                          )}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className={labelClasses}>Tell us about your project *</label>
                    <textarea
                      value={form.message}
                      onChange={e => set('message', e.target.value)}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      placeholder="Describe what you're building, what problem it solves, and any timeline constraints..."
                      rows={5}
                      className={cn(inputClasses, "resize-vertical min-h-[120px]")}
                    />
                  </div>

                  {/* How did you hear */}
                  <div>
                    <label className={labelClasses}>How did you hear about us?</label>
                    <select
                      value={form.heard}
                      onChange={e => set('heard', e.target.value)}
                      className={cn(inputClasses, "cursor-none appearance-none")}
                    >
                      <option value="" className="bg-quantum-slate text-pure-signal">Select...</option>
                      {HEARD_OPTIONS.map(o => (
                        <option key={o} value={o} className="bg-quantum-slate text-pure-signal">
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="secondary" size="lg" onClick={() => setStep(1)}>
                      ← Back
                    </Button>
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={handleSubmit}
                      disabled={!form.message || status === 'loading'}
                    >
                      {status === 'loading' ? 'Sending...' : 'Send Message →'}
                    </Button>
                  </div>

                  {status === 'error' && (
                      <p className="text-[13px] text-[#E24B4A]">
                      Something went wrong. Email us directly at{' '}
                      <a href={`mailto:${SITE.email}`} className="text-plasma-cyan hover:underline">{SITE.email}</a>
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right — Info panel */}
          <motion.div
            variants={fadeUpVariant}
            custom={4}
            initial="initial"
            animate="enter"
            className="md:sticky md:top-[100px] flex flex-col gap-7"
          >
            {[
              { label: 'Response time', value: 'Within 72 hours', sub: 'Usually much faster' },
              { label: 'Email us directly', value: SITE.email, sub: null, link: `mailto:${SITE.email}` },
              { label: 'Phone (India)', value: '+91 9150448003', sub: null, link: 'tel:+919150448003' },
              { label: 'Phone (UAE)', value: '+971 56 553 6690', sub: null, link: 'tel:+971565536690' },
              { label: 'Based in', value: SITE.location, sub: 'Available globally' },
            ].map((item) => (
              <div key={item.label} className="bg-quantum-slate border border-dark-matter rounded-md p-5">
                <div className="font-label text-[10px] font-semibold uppercase tracking-0.1em text-ghost-text mb-2">
                  {item.label}
                </div>
                {item.link ? (
                  <a href={item.link} className="font-mono text-[13px] text-plasma-cyan break-all hover:underline">
                    {item.value}
                  </a>
                ) : (
                  <div className={cn(
                    "font-display text-[15px] font-semibold text-pure-signal",
                    item.sub ? "mb-1" : "mb-0"
                  )}>
                    {item.value}
                  </div>
                )}
                {item.sub && (
                  <div className="text-[12px] text-ghost-text">{item.sub}</div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
