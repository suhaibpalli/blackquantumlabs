// components/ui/Button.tsx
'use client'

import { forwardRef } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  external?: boolean
  fullWidth?: boolean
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
  className,
  children,
  ...props
}, ref) => {
  const base = cn(
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium',
    'transition-all duration-200 ease-out cursor-none',
    'min-h-[48px] select-none', // Fitts's Law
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

  const content = (
    <span style={{ display: 'inherit', alignItems: 'inherit', gap: 'inherit' }}>
      {children}
    </span>
  )

  if (href) {
    return (
      <Link
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={cn(
          base,
          variant === 'primary' && 'gradient-border',
          variant === 'secondary' && 'hover:border-[var(--plasma-cyan)] hover:text-[var(--plasma-cyan)] hover:shadow-[var(--glow-cyan)]',
          variant === 'ghost' && 'hover:text-[var(--pure-signal)]',
        )}
        style={styles[variant]}
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      ref={ref}
      className={cn(
        base,
        variant === 'primary' && 'gradient-border',
        variant === 'secondary' && 'hover:border-[var(--plasma-cyan)] hover:text-[var(--plasma-cyan)]',
        variant === 'ghost' && 'hover:text-[var(--pure-signal)]',
      )}
      style={styles[variant]}
      {...props}
    >
      {content}
    </button>
  )
})

Button.displayName = 'Button'
export default Button