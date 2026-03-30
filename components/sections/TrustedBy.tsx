// components/sections/TrustedBy.tsx
'use client'

import { motion } from 'framer-motion'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

const INDUSTRIES = [
  { name: 'SaaS & Startups' },
  { name: 'E-commerce' },
  { name: 'AI & Automation' },
  { name: 'EdTech' },
  { name: 'FinTech' },
  { name: 'Developer Tools' },
]

export default function TrustedBy() {
  return (
    <section className="bg-void py-s-7 border-b border-border-card">
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          className="mb-s-5"
        >
          <motion.p
            variants={fadeUpVariant}
            custom={0}
            className="font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-ghost-text text-center mb-s-4"
          >
            Industries we build for
          </motion.p>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-s-2">
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry.name}
              variants={fadeUpVariant}
              custom={i}
              initial="initial"
              whileInView="enter"
              viewport={viewportOnce}
              className="px-s-4 py-s-2 opacity-50 transition-opacity duration-200 ease-in-out hover:opacity-100"
              whileHover={{ opacity: 1 }}
            >
              <span className="font-display text-lg font-bold text-star-white tracking-tight whitespace-nowrap">
                {industry.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
