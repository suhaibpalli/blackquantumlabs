// components/sections/WorkGrid.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { PROJECTS } from '@/constants'
import { fadeUpVariant, viewportOnce } from '@/lib/motion'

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
      style={{
        background: '#0E0E1C',
        border: hovered ? '1px solid rgba(0,217,255,0.3)' : '1px solid #252540',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        cursor: isPlaceholder ? 'default' : 'none',
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: hovered
          ? 'border-color 0.2s ease, box-shadow 0.2s ease'
          : 'border-color 0.3s ease, transform 0.5s ease',
        boxShadow: hovered ? '0 0 24px rgba(0,217,255,0.12)' : 'none',
        willChange: 'transform',
        position: 'relative',
      }}
    >
      {/* Image area */}
      <div style={{
        height: '220px',
        background: '#16162A',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.6s ease',
            }}
          />
        ) : (
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: '#3A3A60',
            letterSpacing: '0.08em',
          }}>
            [ image placeholder ]
          </div>
        )}

        {/* Glare */}
        {hovered && (
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(0,217,255,0.05) 0%, transparent 60%)`,
            pointerEvents: 'none',
          }} />
        )}
      </div>

      {/* Card body */}
      <div style={{ padding: '20px 24px 24px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '8px',
        }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {project.tags.slice(0, 3).map(tag => (
              <span key={tag} style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                color: '#5A5A80',
                background: '#16162A',
                border: '1px solid #252540',
                borderRadius: '4px',
                padding: '2px 7px',
                letterSpacing: '0.04em',
              }}>
                {tag}
              </span>
            ))}
          </div>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: '#5A5A80',
          }}>
            {project.year}
          </span>
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '18px',
          fontWeight: 600,
          color: '#F0F0FA',
          marginBottom: '6px',
          letterSpacing: '-0.02em',
        }}>
          {project.title}
        </h3>

        <p style={{
          fontSize: '13px',
          color: '#9090B8',
          lineHeight: 1.6,
          marginBottom: '16px',
        }}>
          {project.description}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{
            fontFamily: 'var(--font-label)',
            fontSize: '10px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#5A5A80',
          }}>
            {project.type}
          </span>
          <motion.span
            animate={{ x: hovered ? 4 : 0, opacity: hovered ? 1 : 0.5 }}
            transition={{ duration: 0.2 }}
            style={{ color: '#00D9FF', fontSize: '16px' }}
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
      <section style={{
        paddingTop: '140px',
        paddingBottom: 'var(--s8)',
        background: 'var(--void)',
      }}>
        <div className="container">
          <motion.div variants={fadeUpVariant} custom={0} initial="initial" animate="enter">
            <SectionLabel>Our Work</SectionLabel>
          </motion.div>
          <motion.h1
            variants={fadeUpVariant}
            custom={1}
            initial="initial"
            animate="enter"
            style={{ marginBottom: '16px' }}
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
            style={{ maxWidth: '440px', fontSize: '16px', marginBottom: '48px' }}
          >
            A selection of work across web, mobile, AI, and design. Each one scoped, built, and shipped.
          </motion.p>

          {/* Filter pills */}
          <motion.div
            variants={fadeUpVariant}
            custom={3}
            initial="initial"
            animate="enter"
            style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}
          >
            {FILTERS.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                style={{
                  fontFamily: 'var(--font-label)',
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  padding: '8px 16px',
                  borderRadius: '100px',
                  border: activeFilter === filter
                    ? '1px solid rgba(0,217,255,0.5)'
                    : '1px solid #252540',
                  background: activeFilter === filter
                    ? 'rgba(0,217,255,0.08)'
                    : 'transparent',
                  color: activeFilter === filter ? '#00D9FF' : '#9090B8',
                  cursor: 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {filter}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section style={{ background: 'var(--void)', paddingBottom: 'var(--s9)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '20px',
            marginBottom: '48px',
          }}>
            {projects.map((project, i) => (
              <ProjectCard key={project.slug + i} project={project} index={i} />
            ))}
          </div>

          {/* Zeigarnik — shows count */}
          <div style={{
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: '#5A5A80',
            letterSpacing: '0.06em',
            marginBottom: '40px',
          }}>
            Showing {projects.length} project{projects.length !== 1 ? 's' : ''}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Button variant="primary" href="/contact" size="lg">
              Start a Project →
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
