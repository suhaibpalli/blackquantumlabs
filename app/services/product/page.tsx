// app/services/product/page.tsx
import ServiceDetail from '@/components/sections/ServiceDetail'
import Footer from '@/components/layout/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Product Development',
  description: 'Web apps, mobile apps, SaaS products, and e-commerce — built for scale and shipped fast.',
}

const SERVICES = [
  { name: 'Landing Page', description: 'Fast, conversion-optimised single-page site for campaigns or product launches.', deliverables: ['Design', 'Dev', 'CMS', 'Deploy'], from: '$499' },
  { name: 'Business Website', description: 'Multi-page site with full brand expression, SEO-optimised and mobile-first.', deliverables: ['Design system', 'Dev', 'SEO', 'Deploy'], from: '$999', popular: true },
  { name: 'Web App / SaaS', description: 'Full-stack product with auth, database, dashboard, and payment integration.', deliverables: ['Architecture', 'Full-stack dev', 'Testing'], from: '$2,999' },
  { name: 'Mobile App', description: 'Cross-platform iOS and Android app with native performance feel.', deliverables: ['UX Research', 'React Native dev', 'App store submit'], from: '$1,999' },
  { name: 'E-commerce Store', description: 'Shopify or custom storefront, payment-ready and conversion-optimised.', deliverables: ['Design', 'Dev', 'Payment', 'Products'], from: '$999' },
]

const FAQS = [
  { q: 'What tech stack do you use for web apps?', a: 'We choose the right tool for the job. For most products, that\'s Next.js + TypeScript + PostgreSQL. We might use different stacks if your project has specific requirements — we\'ll discuss this in discovery.' },
  { q: 'Do you handle app store submission?', a: 'Yes. We manage the full submission process for both the App Store and Google Play, including screenshots, descriptions, and handling any rejection appeals.' },
  { q: 'Can you work with our existing design system?', a: 'Absolutely. We can integrate with your existing components, design tokens, and code conventions. We document everything we create for seamless handoff.' },
  { q: 'What about post-launch support?', a: 'All projects include 30 days of free bug-fix support. After that, you can add our maintenance retainer for ongoing updates, monitoring, and priority support.' },
]

const OTHER_CLUSTERS = [
  { label: 'Design', href: '/services/design' },
  { label: 'Intelligence', href: '/services/intelligence' },
  { label: 'Infrastructure', href: '/services/infrastructure' },
]

export default function ProductPage() {
  return (
    <>
      <ServiceDetail
        clusterId="product"
        clusterLabel="Product"
        icon={<div />}
        headline="Build what users love."
        subheadline="From landing pages to full-stack SaaS products — we architect, design, and ship digital products that perform. Every project is built for your users first, scale second."
        services={SERVICES}
        faqs={FAQS}
        otherClusters={OTHER_CLUSTERS}
      />
      <Footer />
    </>
  )
}
