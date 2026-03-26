// components/layout/MobileMenu.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@/components/ui/Button'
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
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--void)',
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 var(--s-4)',
          }}
        >
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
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
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '36px',
                    fontWeight: 700,
                    color: pathname === link.href ? 'var(--plasma-cyan)' : 'var(--pure-signal)',
                    display: 'block',
                    padding: '12px 0',
                    minHeight: '64px',
                    lineHeight: '1',
                  }}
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
            style={{ marginTop: '48px' }}
          >
            <Button variant="primary" href="/contact" fullWidth>
              Start a Project →
            </Button>
            <p style={{
              marginTop: '24px',
              fontSize: '13px',
              color: 'var(--ghost-text)',
              fontFamily: 'var(--font-mono)',
            }}>
              {SITE.email}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
