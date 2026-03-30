// components/ui/SectionLabel.tsx
import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div
      className={cn('flex items-center gap-3 mb-s-3', className)}
    >
      <div className="w-[2px] h-[14px] bg-plasma-cyan rounded-[1px] shrink-0" />
      <span className="font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-plasma-cyan">
        {children}
      </span>
    </div>
  )
}