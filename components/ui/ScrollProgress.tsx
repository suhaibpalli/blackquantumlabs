// components/ui/ScrollProgress.tsx
'use client'

import { useScroll, useSpring, motion } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(to right, #00D9FF, #7B2FFF)',
        transformOrigin: 'left',
        scaleX,
        zIndex: 9997,
        pointerEvents: 'none',
      }}
    />
  )
}
