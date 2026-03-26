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
    className
  )

  const styles: Record<ButtonVariant, React.CSSProperties> = {
    primary: {
      background: 'transparent',
      color: 'var(--pure-signal)',
      fontFamily: 'var(--font-label)',
      letterSpacing: '0.04em',
    },
    secondary: {
      background: 'transparent',
      border: '1px solid var(--dark-matter)',
      color: 'var(--pure-signal)',
      fontFamily: 'var(--font-label)',
      letterSpacing: '0.04em',
    },
    ghost: {
      background: 'transparent',
      border: 'none',
      color: 'var(--muted-nebula)',
      fontFamily: 'var(--font-body)',
    },
  }

  const element = href ? (
    <Link
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        base,
        variant === 'primary' && 'gradient-border',
        variant === 'secondary' && 'hover:border-[rgba(0,217,255,0.6)] hover:text-[var(--plasma-cyan)]',
        variant === 'ghost' && 'hover:text-[var(--pure-signal)]',
      )}
      style={{
        ...styles[variant],
        ...(variant === 'secondary' ? {
          transition: 'border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease',
        } : {}),
      }}
      onMouseEnter={e => {
        if (variant === 'secondary') {
          (e.currentTarget as HTMLElement).style.boxShadow = 'var(--glow-cyan)'
        }
      }}
      onMouseLeave={e => {
        if (variant === 'secondary') {
          (e.currentTarget as HTMLElement).style.boxShadow = 'none'
        }
      }}
    >
      <span style={{ display: 'inherit', alignItems: 'inherit', gap: 'inherit' }}>
        {children}
      </span>
    </Link>
  ) : (
    <button
      ref={ref}
      className={cn(
        base,
        variant === 'primary' && 'gradient-border',
        variant === 'secondary' && 'hover:border-[rgba(0,217,255,0.6)] hover:text-[var(--plasma-cyan)]',
        variant === 'ghost' && 'hover:text-[var(--pure-signal)]',
      )}
      style={styles[variant]}
      {...props}
    >
      <span style={{ display: 'inherit', alignItems: 'inherit', gap: 'inherit' }}>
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