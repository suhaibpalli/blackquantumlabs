// app/services/intelligence/page.tsx
import ServiceDetail from '@/components/sections/ServiceDetail'
import Footer from '@/components/layout/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Intelligence',
  description: 'AI integration, chatbots, automation workflows, and API development — automate the impossible.',
}

const SERVICES = [
  { name: 'AI Chatbot', description: 'Conversational interface powered by LLMs, trained on your data and integrated with your product.', deliverables: ['UX Design', 'LLM Integration', 'Training', 'Deploy'], from: '$499', popular: true },
  { name: 'AI Integration', description: 'Add AI capabilities to your existing product — summarisation, classification, generation, or reasoning.', deliverables: ['Audit', 'Integration', 'Testing', 'Docs'], from: '$799' },
  { name: 'Automation Workflow', description: 'Connect your tools and eliminate manual tasks with intelligent, event-driven workflows.', deliverables: ['Mapping', 'Build', 'Testing', 'Documentation'], from: '$299' },
  { name: 'API Development', description: 'REST or GraphQL APIs, fully documented, tested, and deployed with auth and rate limiting.', deliverables: ['Design', 'Dev', 'Docs', 'Auth'], from: '$599' },
]

const FAQS = [
  { q: 'Which AI models do you work with?', a: 'We work with all major providers — OpenAI, Anthropic, Google Gemini, and open-source models via Hugging Face or self-hosted. We\'ll recommend the best fit for your use case and budget.' },
  { q: 'How do you handle AI accuracy?', a: 'We design for reliability first. That means prompt engineering, RAG pipelines for domain-specific knowledge, guardrails for edge cases, and structured output validation. We test extensively before launch.' },
  { q: 'Can you integrate with our existing systems?', a: 'Yes. We\'ve integrated AI into CRMs, ERPs, support desks, and custom internal tools. If it has an API, we can connect it.' },
  { q: 'What about data privacy and compliance?', a: 'We design with GDPR and SOC2 considerations in mind from day one. Data handling, retention, and processing are documented and configurable based on your compliance requirements.' },
]

const OTHER_CLUSTERS = [
  { label: 'Product', href: '/services/product' },
  { label: 'Design', href: '/services/design' },
  { label: 'Infrastructure', href: '/services/infrastructure' },
]

export default function IntelligencePage() {
  return (
    <>
      <ServiceDetail
        clusterId="intelligence"
        clusterLabel="Intelligence"
        icon={<div />}
        headline="Automate the impossible."
        subheadline="AI isn't magic — it's infrastructure. We design and build AI systems that integrate seamlessly into your products and workflows. From chatbots to full automation pipelines."
        services={SERVICES}
        faqs={FAQS}
        otherClusters={OTHER_CLUSTERS}
      />
      <Footer />
    </>
  )
}
