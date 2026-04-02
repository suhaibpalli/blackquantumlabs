// components/sections/WhyBQL.tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import SectionLabel from '@/components/ui/SectionLabel'
import { WHY_BQL } from '@/constants'
import { fadeUpVariant, staggerContainer, viewportOnce } from '@/lib/motion'

function StatCard({ stat, label, description, index }: {
  stat: string
  label: string
  description: string
  index: number
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({ x: (y - 0.5) * -14, y: (x - 0.5) * 14 })
    setGlare({ x: x * 100, y: y * 100 })
  }

  const onMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  return (
    <motion.div
      variants={fadeUpVariant}
      custom={index}
      whileInView="enter"
      initial="initial"
      viewport={viewportOnce}
      className="h-full"
    >
      <div
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onMouseLeave}
        className={`bg-quantum-slate rounded-lg p-s-4 relative h-full flex flex-col overflow-hidden will-change-transform cursor-none border ${
          hovered ? 'border-[rgba(0,217,255,0.3)] shadow-glow-cyan' : 'border-dark-matter shadow-none'
        }`}
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: hovered
            ? 'border-color 0.2s ease, box-shadow 0.2s ease'
            : 'border-color 0.3s ease, box-shadow 0.3s ease, transform 0.5s ease',
        }}
      >
        {/* Glare */}
        {hovered && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none rounded-[inherit]"
            style={{
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(0,217,255,0.07) 0%, transparent 65%)`,
            }}
          />
        )}

        <div className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold text-plasma-cyan leading-none mb-3 tracking-tight flex items-baseline">
          {/^\d/.test(stat) ? (
            <>
              <AnimatedCounter
                value={parseFloat(stat.replace(/[^0-9.]/g, ''))}
                duration={1200}
              />
              <span className={stat.replace(/[0-9.]/g, '').length > 2 ? 'text-[0.5em] ml-1' : ''}>
                {stat.replace(/[0-9.]/g, '')}
              </span>
            </>
          ) : stat}
        </div>
        <div className="font-display text-base font-semibold text-pure-signal mb-2">
          {label}
        </div>
        <p className="text-sm leading-relaxed text-muted-nebula">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

export default function WhyBQL() {
  return (
    <section className="section bg-void">
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          className="mb-14"
        >
          <motion.div variants={fadeUpVariant} custom={0}>
            <SectionLabel>Why Black Quantum Labs</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUpVariant}
            custom={1}
            className="text-[clamp(2rem,4vw,3.25rem)] max-w-[480px]"
          >
            Built different.
            <br />
            <span className="gradient-text">By design.</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_BQL.map((item, i) => (
            <StatCard key={item.label} {...item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
