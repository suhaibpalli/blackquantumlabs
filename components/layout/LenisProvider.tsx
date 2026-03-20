'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

let globalLenis: Lenis | null = null

export function getLenis() {
  return globalLenis
}

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })

    globalLenis = lenis

    // Bridge Lenis → Framer Motion useScroll()
    lenis.on('scroll', () => {
      window.dispatchEvent(new Event('scroll'))
    })

    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      globalLenis = null
    }
  }, [])

  return <>{children}</>
}
