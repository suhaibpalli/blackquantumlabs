// app/contact/page.tsx
import ContactPage from '@/components/sections/ContactPage'
import Footer from '@/components/layout/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a project with Black Quantum Labs. We reply within 72 hours.',
}

export default function Contact() {
  return (
    <>
      <ContactPage />
      <Footer />
    </>
  )
}
