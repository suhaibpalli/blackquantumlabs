// components/ui/SectionLabel.tsx
import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div
      className={cn('flex items-center gap-3 mb-6', className)}
    >
      <div style={{
        width: '2px',
        height: '14px',
        background: 'var(--plasma-cyan)',
        borderRadius: '1px',
        flexShrink: 0,
      }} />
      <span style={{
        fontFamily: 'var(--font-label)',
        fontSize: '11px',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        color: 'var(--plasma-cyan)',
      }}>
        {children}
      </span>
    </div>
  )
}