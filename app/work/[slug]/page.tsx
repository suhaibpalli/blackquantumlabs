// app/work/[slug]/page.tsx
import { PROJECTS } from '@/constants'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import Button from '@/components/ui/Button'

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = PROJECTS.find(p => p.slug === slug)

  if (!project) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-mono)', color: '#00D9FF', fontSize: '12px', marginBottom: '16px' }}>404</p>
          <h1 style={{ marginBottom: '24px' }}>Project not found</h1>
          <Button variant="secondary" href="/work">← Back to work</Button>
        </div>
      </div>
    )
  }

  return (
    <>
      <section style={{ paddingTop: '120px', paddingBottom: 'var(--s9)', background: 'var(--void)' }}>
        <div className="container" style={{ maxWidth: '840px' }}>
          <Link href="/work" style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            color: '#9090B8',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '40px',
          }}>
            ← Work
          </Link>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: '#00D9FF',
            letterSpacing: '0.08em',
            marginBottom: '16px',
          }}>
            {project.type} · {project.year}
          </div>
          <h1 style={{ marginBottom: '16px' }}>{project.title}</h1>
          <p style={{ fontSize: '17px', color: '#DCDCF0', maxWidth: '600px', marginBottom: '40px' }}>
            {project.description}
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '60px' }}>
            {project.tags.map(tag => (
              <span key={tag} style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: '#9090B8',
                background: '#16162A',
                border: '1px solid #252540',
                borderRadius: '6px',
                padding: '4px 10px',
              }}>
                {tag}
              </span>
            ))}
          </div>

          {project.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt={project.title}
              style={{ width: '100%', borderRadius: 'var(--radius-lg)', marginBottom: '60px' }}
            />
          )}

          <div style={{
            background: '#16162A',
            border: '1px solid #252540',
            borderRadius: 'var(--radius-lg)',
            padding: '32px',
            textAlign: 'center',
          }}>
            <p style={{ color: '#9090B8', marginBottom: '24px' }}>
              Full case study content will be added here.
            </p>
            <Button variant="primary" href="/contact" size="lg">
              Start a similar project →
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
