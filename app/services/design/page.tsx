// app/services/design/page.tsx
import ServiceDetail from '@/components/sections/ServiceDetail'
import Footer from '@/components/layout/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Design',
  description: 'UI/UX design, brand identity, and design systems — built for clarity and impact.',
}

const SERVICES = [
  { name: 'UI/UX Design', description: 'Research-driven interface design with wireframes, prototypes, and handoff-ready assets.', deliverables: ['Research', 'Wireframes', 'Hi-fi designs', 'Prototype'], from: '$499', popular: true },
  { name: 'Brand Identity', description: 'Logo, color palette, typography, and a complete brand guidelines document.', deliverables: ['Logo variants', 'Palette', 'Type system', 'Guidelines PDF'], from: '$299' },
  { name: 'Design System', description: 'Reusable component library with tokens, variants, and documentation for your team.', deliverables: ['Design tokens', 'Components', 'Figma library', 'Documentation'], from: '$799' },
  { name: 'Prototyping', description: 'High-fidelity interactive prototypes for user testing and stakeholder alignment.', deliverables: ['Interactive prototype', 'User flows', 'Micro-interactions', 'Handoff'], from: '$399' },
]

const FAQS = [
  { q: 'What does the design process look like?', a: 'We start with discovery — understanding your users and goals. Then wireframes to validate structure, then high-fidelity designs with your brand applied. Each stage has a feedback round before we move forward.' },
  { q: 'Do you deliver Figma files?', a: 'Yes, always. You get a fully organised Figma file with components, variants, auto-layout, and a developer handoff mode so your engineers can inspect everything.' },
  { q: 'Can you redesign an existing product?', a: 'Yes. We\'ve done many redesigns. We start with an audit of the current product, identify quick wins and structural issues, then propose a phased approach if needed.' },
]

const OTHER_CLUSTERS = [
  { label: 'Product', href: '/services/product' },
  { label: 'Intelligence', href: '/services/intelligence' },
  { label: 'Infrastructure', href: '/services/infrastructure' },
]

export default function DesignPage() {
  return (
    <>
      <ServiceDetail
        clusterId="design"
        clusterLabel="Design"
        icon={<div />}
        headline="Make it unforgettable."
        subheadline="Design isn't decoration — it's how your product communicates. We create interfaces that are clear, intuitive, and distinctly yours. From brand identity to full design systems."
        services={SERVICES}
        faqs={FAQS}
        otherClusters={OTHER_CLUSTERS}
      />
      <Footer />
    </>
  )
}
