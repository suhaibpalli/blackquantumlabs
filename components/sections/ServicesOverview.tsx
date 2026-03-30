// components/sections/ServicesOverview.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { SERVICE_CLUSTERS } from '@/constants'
import { staggerContainer, fadeUpVariant, viewportOnce } from '@/lib/motion'
import { cn } from '@/lib/utils'

const ICONS: Record<string, React.ReactNode> = {
  hexagon: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M11 2L19.66 7V17L11 22L2.34 17V7L11 2Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  diamond: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M11 2L20 11L11 20L2 11L11 2Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  circle: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="8.5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="11" cy="11" r="3" fill="currentColor"/>
    </svg>
  ),
  triangle: (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M11 3L20 19H2L11 3Z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
}

function ServiceCard({ cluster, index }: {
  cluster: typeof SERVICE_CLUSTERS[number]
  index: number
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({ x: (y - 0.5) * -12, y: (x - 0.5) * 12 })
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
      <Link href={cluster.href} className="block h-full">
        <div
          onMouseMove={onMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={onMouseLeave}
          className={cn(
            "relative h-full flex flex-col overflow-hidden bg-quantum-slate rounded-lg p-7 cursor-none transition-all duration-300 will-change-transform border",
            hovered ? "border-[rgba(0,217,255,0.35)] shadow-glow-cyan" : "border-dark-matter shadow-none"
          )}
          style={{
            transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          {/* Glare overlay */}
          {hovered && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none rounded-[inherit]"
              style={{
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(0,217,255,0.06) 0%, transparent 60%)`,
              }}
            />
          )}

          {/* Icon */}
          <div className="text-plasma-cyan mb-5 inline-flex">
            {ICONS[cluster.icon]}
          </div>

          {/* Cluster label */}
          <div className="font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-ghost-text mb-2">
            {cluster.label}
          </div>

          {/* Headline */}
          <h3 className="font-display text-[20px] font-semibold text-pure-signal leading-[1.2] mb-4 tracking-[-0.02em]">
            {cluster.headline}
          </h3>

          {/* Services list */}
          <ul className="list-none mb-6">
            {cluster.services.map((service) => (
              <li
                key={service}
                className="font-body text-[13px] text-muted-nebula py-1 flex items-center gap-2"
              >
                <span className="w-[3px] h-[3px] rounded-full bg-ghost-text shrink-0" />
                {service}
              </li>
            ))}
          </ul>

          {/* Footer: price + arrow */}
          <div className="flex items-center justify-between mt-auto">
            <span className="font-mono text-[12px] text-plasma-cyan">
              From {cluster.startingFrom}
            </span>
            <motion.span
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-plasma-cyan text-[16px]"
            >
              →
            </motion.span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function ServicesOverview() {
  return (
    <section className="section bg-void">
      <div className="container">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="enter"
          viewport={viewportOnce}
          className="mb-14"
        >
          <motion.div variants={fadeUpVariant} custom={0}>
            <SectionLabel>What We Do</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUpVariant}
            custom={1}
            className="text-[clamp(32px,4vw,52px)] max-w-[520px] mb-4"
          >
            Four disciplines.
            <br />
            <span className="gradient-text">One studio.</span>
          </motion.h2>
          <motion.p
            variants={fadeUpVariant}
            custom={2}
            className="max-w-[440px] text-base"
          >
            No handoff friction. No agency bloat. Just precise digital craft across every layer of your product.
          </motion.p>
        </motion.div>

        {/* 2×2 Grid */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 mb-12">
          {SERVICE_CLUSTERS.map((cluster, i) => (
            <ServiceCard key={cluster.id} cluster={cluster} index={i} />
          ))}
        </div>

        {/* Section CTA — Fitts, 2 max — Hick */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <Button variant="secondary" href="/services" size="lg">
            See All Services →
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
