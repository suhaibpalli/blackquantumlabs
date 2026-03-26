// components/sections/ContactPage.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { SITE } from '@/constants'
import { fadeUpVariant } from '@/lib/motion'

type Step = 1 | 2
type SuccessState = 'idle' | 'loading' | 'success' | 'error'

const BUDGET_OPTIONS = ['< $500', '$500 – $2K', '$2K – $10K', '$10K+', 'Not sure yet']
const SERVICE_OPTIONS = ['Web Design & Dev', 'Mobile App', 'SaaS / Product', 'UI/UX Design', 'AI / Automation', 'Branding', 'DevOps / Cloud', 'Other']
const HEARD_OPTIONS = ['Google', 'LinkedIn', 'Twitter / X', 'Upwork / Fiverr', 'Referral', 'Other']

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'var(--quantum-slate)',
  border: '1px solid var(--dark-matter)',
  borderRadius: 'var(--radius-md)',
  padding: '12px 16px',
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--text-sm)',
  color: 'var(--pure-signal)',
  outline: 'none',
  transition: 'border-color 0.2s ease',
}

const labelStyle: React.CSSProperties = {
  fontFamily: 'var(--font-label)',
  fontSize: '10px',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: 'var(--muted-nebula)',
  marginBottom: '8px',
  display: 'block',
}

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

  const focusStyle = (field: string): React.CSSProperties => ({
    ...inputStyle,
    borderColor: focused === field ? 'rgba(0,217,255,0.5)' : 'var(--dark-matter)',
    boxShadow: focused === field ? '0 0 0 3px rgba(0,217,255,0.06)' : 'none',
  })

  if (status === 'success') {
    return (
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--void)',
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', maxWidth: '480px', padding: '0 24px' }}
        >
          {/* Animated checkmark */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4, ease: 'backOut' }}
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              border: '2px solid #00FFB2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 32px',
            }}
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

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 4vw, 44px)',
            color: '#F0F0FA',
          }}>
            You&apos;re in the queue.
          </h2>
          <p style={{ color: 'var(--muted-nebula)', fontSize: '15px', lineHeight: 1.7, marginBottom: '36px' }}>
            We&apos;ve received your message and will respond within{' '}
            <span style={{ color: 'var(--plasma-cyan)' }}>72 hours</span>.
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
    <section style={{ paddingTop: '120px', paddingBottom: 'var(--s-9)', background: 'var(--void)', minHeight: '100vh' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 360px',
          gap: '80px',
          alignItems: 'start',
        }}
          className="contact-grid"
        >
          {/* Left — Form */}
          <div>
            <motion.div variants={fadeUpVariant} custom={0} initial="initial" animate="enter">
              <SectionLabel>Contact</SectionLabel>
            </motion.div>
            <motion.h1 variants={fadeUpVariant} custom={1} initial="initial" animate="enter"
              style={{ fontSize: 'clamp(32px, 5vw, 56px)', marginBottom: '8px' }}
            >
              Let&apos;s build
              <br />
              <span className="gradient-text">something real.</span>
            </motion.h1>
            <motion.p variants={fadeUpVariant} custom={2} initial="initial" animate="enter"
               style={{ fontSize: '15px', color: 'var(--muted-nebula)', marginBottom: '48px' }}
            >
              No long intake forms. Just tell us what you need.
            </motion.p>

            {/* Step indicator — Zeigarnik */}
            <motion.div
              variants={fadeUpVariant}
              custom={3}
              initial="initial"
              animate="enter"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '36px',
              }}
            >
                  {[1, 2].map((s) => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '24px', height: '24px',
                    borderRadius: '50%',
                    border: step >= s ? '1px solid var(--plasma-cyan)' : '1px solid var(--dark-matter)',
                    background: step > s ? 'var(--plasma-cyan)' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: step >= s ? 'var(--plasma-cyan)' : 'var(--ghost-text)',
                    transition: 'all 0.3s ease',
                  }}>
                    {step > s ? '✓' : s}
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: step >= s ? 'var(--muted-nebula)' : 'var(--ghost-text)',
                    letterSpacing: '0.06em',
                  }}>
                    {s === 1 ? 'About you' : 'Your project'}
                  </span>
                  {s < 2 && (
                    <div style={{
                      width: '32px', height: '1px',
                      background: step > s ? 'var(--plasma-cyan)' : 'var(--dark-matter)',
                      transition: 'background 0.3s ease',
                    }} />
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
                  style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
                >
                  <div>
                    <label style={labelStyle}>Your name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => set('name', e.target.value)}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      placeholder="Alex Chen"
                      style={focusStyle('name')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email address *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => set('email', e.target.value)}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      placeholder="alex@company.com"
                      style={focusStyle('email')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Company / Project name</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => set('company', e.target.value)}
                      onFocus={() => setFocused('company')}
                      onBlur={() => setFocused(null)}
                      placeholder="Acme Inc."
                      style={focusStyle('company')}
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
                  style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
                >
                  {/* Service selector */}
                  <div>
                    <label style={labelStyle}>What do you need?</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {SERVICE_OPTIONS.map(opt => (
                        <button
                          key={opt}
                          onClick={() => set('service', opt)}
                          style={{
                            fontFamily: 'var(--font-label)',
                            fontSize: '11px',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            padding: '8px 14px',
                            borderRadius: '8px',
                            border: form.service === opt ? '1px solid rgba(0,217,255,0.5)' : '1px solid var(--dark-matter)',
                            background: form.service === opt ? 'rgba(0,217,255,0.08)' : 'var(--quantum-slate)',
                            color: form.service === opt ? 'var(--plasma-cyan)' : 'var(--muted-nebula)',
                            cursor: 'none',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label style={labelStyle}>Estimated budget</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {BUDGET_OPTIONS.map(opt => (
                        <button
                          key={opt}
                          onClick={() => set('budget', opt)}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '12px',
                            padding: '8px 14px',
                            borderRadius: '8px',
                            border: form.budget === opt ? '1px solid rgba(0,217,255,0.5)' : '1px solid var(--dark-matter)',
                            background: form.budget === opt ? 'rgba(0,217,255,0.08)' : 'var(--quantum-slate)',
                            color: form.budget === opt ? 'var(--plasma-cyan)' : 'var(--muted-nebula)',
                            cursor: 'none',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label style={labelStyle}>Tell us about your project *</label>
                    <textarea
                      value={form.message}
                      onChange={e => set('message', e.target.value)}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      placeholder="Describe what you're building, what problem it solves, and any timeline constraints..."
                      rows={5}
                      style={{
                        ...focusStyle('message'),
                        resize: 'vertical',
                        minHeight: '120px',
                      }}
                    />
                  </div>

                  {/* How did you hear */}
                  <div>
                    <label style={labelStyle}>How did you hear about us?</label>
                    <select
                      value={form.heard}
                      onChange={e => set('heard', e.target.value)}
                      style={{ ...inputStyle, cursor: 'none' }}
                    >
                      <option value="">Select...</option>
                      {HEARD_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>

                  <div style={{ display: 'flex', gap: '12px' }}>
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
                      <p style={{ fontSize: '13px', color: '#E24B4A' }}>
                      Something went wrong. Email us directly at{' '}
                      <a href={`mailto:${SITE.email}`} style={{ color: 'var(--plasma-cyan)' }}>{SITE.email}</a>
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
            style={{
              position: 'sticky',
              top: '100px',
              display: 'flex',
              flexDirection: 'column',
              gap: '28px',
            }}
          >
            {[
              { label: 'Response time', value: 'Within 72 hours', sub: 'Usually much faster' },
              { label: 'Email us directly', value: SITE.email, sub: null, link: `mailto:${SITE.email}` },
              { label: 'Based in', value: SITE.location, sub: 'Available globally' },
            ].map((item) => (
              <div key={item.label} style={{
                background: 'var(--quantum-slate)',
                border: '1px solid var(--dark-matter)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
              }}>
                <div style={{
                  fontFamily: 'var(--font-label)',
                  fontSize: '10px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--ghost-text)',
                  marginBottom: '8px',
                }}>
                  {item.label}
                </div>
                {item.link ? (
                  <a href={item.link} style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    color: 'var(--plasma-cyan)',
                    wordBreak: 'break-all',
                  }}>
                    {item.value}
                  </a>
                ) : (
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: 'var(--pure-signal)',
                    marginBottom: item.sub ? '4px' : '0',
                  }}>
                    {item.value}
                  </div>
                )}
                {item.sub && (
                  <div style={{ fontSize: '12px', color: 'var(--ghost-text)' }}>{item.sub}</div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .contact-grid > div:last-child { position: static !important; }
        }
        input::placeholder, textarea::placeholder { color: var(--ghost-text); }
        select option { background: var(--quantum-slate); color: var(--pure-signal); }
      `}</style>
    </section>
  )
}
