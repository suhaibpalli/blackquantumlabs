// components/layout/Nav.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import MobileMenu from '@/components/layout/MobileMenu'
import { NAV_LINKS } from '@/constants'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const [prevPathname, setPrevPathname] = useState(pathname)

  // Close mobile menu on route change
  if (pathname !== prevPathname) {
    setPrevPathname(pathname)
    if (menuOpen) setMenuOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-sticky transition-all duration-300 overflow-hidden",
          scrolled 
            ? "h-[60px] backdrop-blur-lg bg-bg-primary/85 border-b border-border-subtle" 
            : "h-[72px] bg-transparent border-b-0"
        )}
      >
        <div className="container h-full flex items-center justify-between px-4 md:px-s-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <Logo className="text-accent-cyan group-hover:text-text-primary" size={32} />
            <span className="font-display text-[17px] font-bold text-text-primary tracking-[-0.02em]">
              Black Quantum Labs
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-body text-sm transition-colors duration-200 relative",
                  pathname === link.href ? "text-text-primary" : "text-text-body"
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-accent-cyan"
                  />
                )}
              </Link>
            ))}
            <Button variant="primary" href="/contact" size="md">
              Start a Project →
            </Button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="md:hidden flex flex-col gap-[5px] p-2 bg-none border-none cursor-none"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{
                  rotate: menuOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                  translateY: menuOpen ? (i === 0 ? 7 : i === 2 ? -7 : 0) : 0,
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
                transition={{ duration: 0.2 }}
                className="block w-[22px] h-[1.5px] bg-text-primary rounded-[1px] origin-center"
              />
            ))}
          </button>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
