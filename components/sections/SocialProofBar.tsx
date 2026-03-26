// components/sections/SocialProofBar.tsx
import React from 'react'

const ITEMS = [
  '★ Built for global clients',
  '⬡ Full-stack studio',
  '→ 72hr response guarantee',
  '◈ Web · Mobile · AI · Design',
  '◉ Remote-first, async-friendly',
  '⬢ Fixed pricing, no surprises',
]

export default function SocialProofBar() {
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div
      style={{
        position: 'relative',
        borderTop: '1px solid var(--dark-matter)',
        borderBottom: '1px solid var(--dark-matter)',
        overflow: 'hidden',
        height: '48px',
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(14,14,28,0.6)',
      }}
    >
      {/* Left fade */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: '80px',
        background: 'linear-gradient(to right, var(--void), transparent)',
        zIndex: 2, pointerEvents: 'none',
      }} />
      {/* Right fade */}
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0, width: '80px',
        background: 'linear-gradient(to left, var(--void), transparent)',
        zIndex: 2, pointerEvents: 'none',
      }} />

      <div
        style={{
          display: 'flex',
          gap: '0',
          animation: 'marquee 28s linear infinite',
          whiteSpace: 'nowrap',
          willChange: 'transform',
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'var(--ghost-text)',
              letterSpacing: '0.06em',
              padding: '0 32px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            {item}
            <span style={{ color: 'var(--plasma-cyan)', opacity: 0.4 }}>·</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          div[style*="marquee"] { animation: none; }
        }
      `}</style>
    </div>
  )
}
