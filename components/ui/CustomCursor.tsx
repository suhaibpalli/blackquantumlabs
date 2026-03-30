// components/ui/CustomCursor.tsx
'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0
    let raf: number
    let isHovering = false

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`
    }

    // Event delegation — works on ALL elements including dynamically rendered
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as Element
      if (target.closest('a, button, [data-cursor]')) {
        if (isHovering) return
        isHovering = true
        ring.classList.add('cursor-ring-active')
        ring.classList.remove('cursor-ring-default')
        dot.style.opacity = '0'
        dot.style.transform += ' scale(0)'
      }
    }

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as Element
      if (target.closest('a, button, [data-cursor]')) {
        const related = e.relatedTarget as Element | null
        if (related?.closest('a, button, [data-cursor]')) return
        isHovering = false
        ring.classList.remove('cursor-ring-active')
        ring.classList.add('cursor-ring-default')
        dot.style.opacity = '1'
      }
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const animate = () => {
      ringX = lerp(ringX, mouseX, 0.1)
      ringY = lerp(ringY, mouseY, 0.1)
      ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    document.addEventListener('touchstart', () => {
      dot.style.display = 'none'
      ring.style.display = 'none'
    }, { once: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-plasma-cyan pointer-events-none z-cursor transition-[opacity,transform] duration-150 ease-out will-change-transform"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 cursor-ring-default rounded-full pointer-events-none z-[9998] transition-[width,height,border-color,background-color] duration-250 ease-out will-change-transform"
      />
    </>
  )
  }