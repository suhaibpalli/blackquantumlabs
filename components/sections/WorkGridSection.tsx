// components/sections/WorkGrid.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { PROJECTS } from '@/constants'
import { fadeUpVariant, viewportOnce } from '@/lib/motion'
import { cn } from '@/lib/utils'

const FILTERS = ['All', 'Web', 'Mobile', 'AI', 'Design', 'Brand']

// Empty state placeholder cards shown until real projects added
const PLACEHOLDER_PROJECTS = [
  { slug: '#', title: 'Project coming soon', type: 'Web App', year: '2025', description: 'Details to be added.', tags: ['Next.js'], image: '', featured: true },
  { slug: '#', title: 'Project coming soon', type: 'Mobile', year: '2025', description: 'Details to be added.', tags: ['React Native'], image: '', featured: false },
  { slug: '#', title: 'Project coming soon', type: 'AI', year: '2025', description: 'Details to be added.', tags: ['Python', 'OpenAI'], image: '', featured: false },
]

function ProjectCard({ project, index }: { project: typeof PLACEHOLDER_PROJECTS[number]; index: number }) {
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50 })

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({ x: (y - 0.5) * -8, y: (x - 0.5) * 8 })
    setGlare({ x: x * 100, y: y * 100 })
  }

  const onMouseLeave = () => { setTilt({ x: 0, y: 0 }); setHovered(false) }

  const isPlaceholder = project.slug === '#'

  const cardContent = (
    <div
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onMouseLeave}
      className={cn(
        "bg-deep-space rounded-lg overflow-hidden relative transition-all duration-300 will-change-transform border",
        isPlaceholder ? "cursor-default" : "cursor-none",
        hovered ? "border-[rgba(0,217,255,0.3)] shadow-[0_0_24px_rgba(0,217,255,0.12)]" : "border-dark-matter shadow-none"
      )}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      {/* Image area */}
      <div className="h-[220px] bg-quantum-slate relative overflow-hidden flex items-center justify-center">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.title}
            className={cn(
              "w-full h-full object-cover transition-transform duration-[600ms] ease-out",
              hovered ? "scale-105" : "scale-100"
            )}
          />
        ) : (
          <div className="font-mono text-[11px] text-ghost-text tracking-[0.08em]">
            [ image placeholder ]
          </div>
        )}
      </div>

      {/* Glare overlay */}
      {hovered && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(0,217,255,0.05) 0%, transparent 60%)`,
        }} />
      )}

      {/* Card body */}
      <div className="px-6 pt-5 pb-6">
        <h3 className="font-display text-[18px] font-semibold text-pure-signal mb-1.5 tracking-[-0.02em]">
          {project.title}
        </h3>

        <p className="text-[13px] text-muted-nebula leading-[1.6] mb-4">
          {project.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-ghost-text">
            {project.type}
          </span>
          <motion.span
            animate={{ x: hovered ? 4 : 0, opacity: hovered ? 1 : 0.5 }}
            transition={{ duration: 0.2 }}
            className="text-plasma-cyan text-[16px]"
          >
            ↗
          </motion.span>
        </div>
      </div>
    </div>
  )

  return (
    <motion.div
      variants={fadeUpVariant}
      custom={index}
      initial="initial"
      whileInView="enter"
      viewport={viewportOnce}
    >
      {isPlaceholder ? cardContent : <Link href={`/work/${project.slug}`}>{cardContent}</Link>}
    </motion.div>
  )
}

export default function WorkGridSection() {
  const [activeFilter, setActiveFilter] = useState('All')
  const allProjects = PROJECTS.length > 0 ? PROJECTS : PLACEHOLDER_PROJECTS
  const projects = activeFilter === 'All'
    ? allProjects
    : allProjects.filter(p =>
        p.type.toLowerCase().includes(activeFilter.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(activeFilter.toLowerCase()))
      )

  return (
    <>
      {/* Hero */}
      <section className="pt-[140px] pb-s-8 bg-void">
        <div className="container">
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" animate="enter">
            <SectionLabel>Our Work</SectionLabel>
          </motion.div>
          <motion.h1
            variants={fadeUpVariant}
            custom={1}
            initial="initial"
            animate="enter"
            className="mb-4"
          >
            Projects that ship.
            <br />
            <span className="gradient-text">Products that last.</span>
          </motion.h1>
          <motion.p
            variants={fadeUpVariant}
            custom={2}
            initial="initial"
            animate="enter"
            className="max-w-[440px] text-base mb-12"
          >
            A selection of work across web, mobile, AI, and design. Each one scoped, built, and shipped.
          </motion.p>

          {/* Filter pills */}
          <motion.div
            variants={fadeUpVariant}
            custom={3}
            initial="initial"
            animate="enter"
            className="flex gap-2 flex-wrap"
          >
            {FILTERS.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "font-label text-[11px] font-semibold uppercase tracking-[0.08em] px-4 py-2 rounded-full border cursor-none transition-all duration-200",
                  activeFilter === filter
                    ? "border-[rgba(0,217,255,0.5)] bg-[rgba(0,217,255,0.08)] text-plasma-cyan"
                    : "border-dark-matter bg-transparent text-muted-nebula"
                )}
              >
                {filter}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-void pb-s-9">
        <div className="container">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-5 mb-12">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug + i} project={project} index={i} />
            ))}
          </div>

          {/* Zeigarnik — shows count */}
          <div className="text-center font-mono text-[11px] text-ghost-text tracking-[0.06em] mb-10">
            Showing {projects.length} project{projects.length !== 1 ? 's' : ''}
          </div>

          <div className="flex justify-center">
            <Button variant="primary" href="/contact" size="lg">
              Start a Project →
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
