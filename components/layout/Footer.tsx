// components/layout/Footer.tsx
import Link from 'next/link'
import { SITE, FOOTER_LINKS } from '@/constants'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      background: 'var(--void)',
      borderTop: '1px solid var(--dark-matter)',
      padding: 'var(--s-8) 0 var(--s-5)',
    }}>
      <div className="container">
        {/* Top row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr repeat(3, auto)',
          gap: '48px',
          marginBottom: '64px',
        }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <Link href="/">
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '22px',
                fontWeight: 700,
                color: 'var(--pure-signal)',
                letterSpacing: '-0.02em',
                display: 'block',
                marginBottom: '12px',
              }}>
                BQL
              </span>
            </Link>
            <p style={{
              fontSize: '13px',
              color: 'var(--ghost-text)',
              maxWidth: '220px',
              lineHeight: 1.65,
              marginBottom: '20px',
            }}>
              {SITE.tagline}
            </p>
            <a
              href={`mailto:${SITE.email}`}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'var(--plasma-cyan)',
                letterSpacing: '0.04em',
              }}
            >
              {SITE.email}
            </a>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <div style={{
                fontFamily: 'var(--font-label)',
                fontSize: '10px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--ghost-text)',
                marginBottom: '16px',
              }}>
                {col.heading}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '13px',
                        color: 'var(--muted-nebula)',
                        transition: 'color 0.2s ease',
                      }}
                      className="footer-link"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--dark-matter)',
          paddingTop: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--ghost-text)',
            letterSpacing: '0.06em',
          }}>
            © {year} {SITE.name}. All rights reserved.
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--ghost-text)',
            letterSpacing: '0.06em',
          }}>
            {SITE.location}
          </span>
        </div>
      </div>

      <style>{`
        .footer-link:hover { color: var(--pure-signal) !important; }
        @media (max-width: 767px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </footer>
  )
}
