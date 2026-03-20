// app/about/page.tsx
import AboutPage from '@/components/sections/AboutPage'
import Footer from '@/components/layout/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'Black Quantum Labs — a precision digital studio built for ambitious products.',
}

export default function About() {
  return (
    <>
      <AboutPage />
      <Footer />
    </>
  )
}
