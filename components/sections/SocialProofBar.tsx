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
    <div className="relative border-t border-b border-dark-matter overflow-hidden h-12 flex items-center bg-[rgba(14,14,28,0.6)]">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-void to-transparent z-[2] pointer-events-none" />
      
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-void to-transparent z-[2] pointer-events-none" />

      <div className="flex gap-0 animate-[marquee_28s_linear_infinite] whitespace-nowrap will-change-transform motion-reduce:animate-none">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono text-[11px] text-ghost-text tracking-wider px-8 flex items-center gap-2"
          >
            {item}
            <span className="text-plasma-cyan opacity-40">·</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
