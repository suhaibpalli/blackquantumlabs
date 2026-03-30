// components/ui/Button.tsx
'use client'

import { forwardRef } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import MagneticButton from './MagneticButton'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  external?: boolean
  fullWidth?: boolean
  magnetic?: boolean
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'secondary',
  size = 'md',
  href,
  external,
  fullWidth,
  magnetic = true,
  className,
  children,
  ...props
}, ref) => {
  const base = cn(
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium',
    'transition-all duration-200 ease-out cursor-none',
    'min-h-[48px] select-none',
    sizeClasses[size],
    fullWidth && 'w-full',
    variant === 'primary' && 'bg-transparent text-pure-signal font-label tracking-[0.04em]',
    variant === 'secondary' && 'bg-transparent border border-dark-matter text-pure-signal font-label tracking-[0.04em] hover:border-plasma-cyan/60 hover:text-plasma-cyan hover:shadow-glow-cyan transition-[border-color,color,box-shadow]',
    variant === 'ghost' && 'bg-transparent border-none text-muted-nebula font-body hover:text-pure-signal',
    variant === 'primary' && 'gradient-border',
    className
  )

  const element = href ? (
    <Link
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={base}
    >
      <span className="inline-flex items-center gap-inherit">
        {children}
      </span>
    </Link>
  ) : (
    <button
      ref={ref}
      className={base}
      {...props}
    >
      <span className="inline-flex items-center gap-inherit">
        {children}
      </span>
    </button>
  )

  // Only apply magnetic to primary variant, not full-width mobile buttons
  if (variant === 'primary' && magnetic && !fullWidth) {
    return <MagneticButton strength={0.3} radius={90}>{element}</MagneticButton>
  }

  return element
})

Button.displayName = 'Button'
export default Button