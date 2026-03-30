// components/layout/Footer.tsx
import Link from 'next/link'
import Logo from '@/components/ui/Logo'
import { SITE, FOOTER_LINKS } from '@/constants'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-void border-t border-dark-matter pt-s-8 pb-s-5">
      <div className="container">
        {/* Top row */}
        <div className="grid grid-cols-2 md:grid-cols-[1fr_repeat(3,auto)] gap-8 md:gap-12 mb-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <Logo className="text-accent-cyan group-hover:text-text-primary" size={32} />
              <span className="font-display text-[22px] font-bold text-text-primary tracking-[-0.02em]">
                {SITE.name}
              </span>
            </Link>
            <p className="text-[13px] text-text-muted max-w-[220px] leading-[1.65] mb-5">
              {SITE.tagline}
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="font-mono text-[12px] text-accent-cyan tracking-[0.04em] hover:underline"
            >
              {SITE.email}
            </a>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <div className="font-label text-[10px] font-semibold uppercase tracking-widest text-text-muted mb-4">
                {col.heading}
              </div>
              <ul className="list-none flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="font-body text-[13px] text-text-body transition-colors duration-200 hover:text-text-primary"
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
        <div className="border-t border-border-card pt-6 flex items-center justify-between flex-wrap gap-3">
          <span className="font-mono text-[11px] text-text-muted tracking-[0.06em]">
            © {year} {SITE.name}. All rights reserved.
          </span>
          <span className="font-mono text-[11px] text-text-muted tracking-[0.06em]">
            {SITE.location}
          </span>
        </div>
      </div>
    </footer>
  )
}
