// components/sections/StatsBar.tsx
'use client'

import { motion } from 'framer-motion'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { fadeUpVariant, viewportOnce } from '@/lib/motion'

const STATS = [
  { value: 12, suffix: '+', label: 'Projects shipped' },
  { value: 4, suffix: '', label: 'Disciplines' },
  { value: 100, suffix: '%', label: 'Remote delivery' },
  { value: 3, suffix: ' continents', label: 'Global reach' },
]

export default function StatsBar() {
  return (
    <section className="bg-deep-space border-t border-b border-border-card py-s-7">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-s-2 md:gap-s-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariant}
              custom={i}
              initial="initial"
              whileInView="enter"
              viewport={viewportOnce}
              className="text-center p-s-3 relative"
            >
              {i > 0 && (
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-10 bg-border-card hidden md:block"
                />
              )}
              <div className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold text-plasma-cyan leading-none mb-s-1 tracking-tight flex items-baseline justify-center">
                <AnimatedCounter
                  value={stat.value}
                  duration={1800}
                />
                <span className={stat.suffix.length > 2 ? 'text-[0.45em] ml-1' : ''}>
                  {stat.suffix}
                </span>
              </div>
              <div className="font-label text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-ghost-text">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
