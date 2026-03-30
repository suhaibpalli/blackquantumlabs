// components/layout/MobileMenu.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import { NAV_LINKS, SITE } from '@/constants'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-bg-primary z-cursor flex flex-col justify-center px-s-4"
        >
          <div className="absolute top-6 left-6">
            <Link href="/" onClick={onClose} className="flex items-center gap-3">
              <Logo className="text-accent-cyan" size={32} />
              <span className="font-display text-[18px] font-bold text-text-primary tracking-[-0.02em]">
                {SITE.name}
              </span>
            </Link>
          </div>
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={`
                    font-display text-4xl font-bold block py-3 min-h-s-7 leading-none
                    ${pathname === link.href ? 'text-accent-cyan' : 'text-text-primary'}
                  `}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-12"
          >
            <Button variant="primary" href="/contact" fullWidth>
              Start a Project →
            </Button>
            <p className="mt-6 text-[13px] text-text-muted font-mono">
              {SITE.email}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
