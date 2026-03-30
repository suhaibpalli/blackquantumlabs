// components/sections/Testimonials.tsx
'use client'

import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import { TESTIMONIALS } from '@/constants'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

const PLACEHOLDER = [
  { quote: 'Testimonial coming soon.', name: '—', role: 'Client', company: '' },
  { quote: 'Testimonial coming soon.', name: '—', role: 'Client', company: '' },
  { quote: 'Testimonial coming soon.', name: '—', role: 'Client', company: '' },
]

export default function Testimonials() {
  const items = TESTIMONIALS.length > 0 ? TESTIMONIALS : PLACEHOLDER
  const isEmpty = TESTIMONIALS.length === 0

  if (isEmpty) return null // Hide section entirely until real testimonials exist

  return (
    <section className="section bg-deep-space">
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          className="mb-14"
        >
          <motion.div variants={fadeUpVariant} custom={0}>
            <SectionLabel>What Clients Say</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUpVariant}
            custom={1}
            className="text-[clamp(2rem,4vw,3.25rem)]"
          >
            Don&apos;t take our word for it.
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUpVariant}
              custom={i}
              initial="initial"
              whileInView="enter"
              viewport={viewportOnce}
              className="bg-quantum-slate border border-dark-matter rounded-lg p-s-4 flex flex-col gap-6"
            >
              {/* Quote mark */}
              <div className="font-display text-[48px] leading-none text-plasma-cyan opacity-30 mb-[-8px]">
                &quot;
              </div>
              <p className="font-body text-[15px] text-star-white leading-[1.7] italic flex-1">
                {t.quote}
              </p>
              <div>
                <div className="font-display text-sm font-semibold text-pure-signal">
                  {t.name}
                </div>
                <div className="font-body text-[12px] text-ghost-text mt-[2px]">
                  {t.role}{t.company ? `, ${t.company}` : ''}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
