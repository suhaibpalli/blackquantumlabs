import { Variants } from 'framer-motion'

export const fadeUpVariant: Variants = {
  initial: { opacity: 0, y: 24, filter: 'blur(4px)' },
  enter: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

export const fadeInVariant: Variants = {
  initial: { opacity: 0 },
  enter: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export const staggerContainer: Variants = {
  initial: {},
  enter: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

export const staggerContainerSlow: Variants = {
  initial: {},
  enter: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

export const slideInLeft: Variants = {
  initial: { opacity: 0, x: -32 },
  enter: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

export const clipReveal: Variants = {
  initial: { clipPath: 'inset(0 100% 0 0)' },
  enter: {
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
  },
}

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.94 },
  enter: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

// Default viewport config — fire once, 15% threshold
export const viewportOnce = { once: true, amount: 0.15 }