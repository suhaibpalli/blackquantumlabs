// constants/index.ts

export const SITE = {
    name: 'Black Quantum Labs',
    shortName: 'BQL',
    tagline: 'We engineer the digital unknown.',
    description:
        'Full-service digital studio. Web, mobile, AI, and design for startups and businesses worldwide.',
    email: 'hello@blackquantumlabs.com',
    url: 'https://blackquantumlabs.com',
    location: 'Chennai, India',
    responseTime: '72 hours',
    foundedYear: '2025',
}

export const NAV_LINKS = [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
]

export const SERVICE_CLUSTERS = [
    {
        id: 'product',
        icon: 'hexagon',
        label: 'Product',
        headline: 'Build what users love',
        services: ['Web Design & Development', 'Mobile App Development', 'SaaS & Web Apps', 'CMS & E-commerce'],
        href: '/services/product',
        startingFrom: '$499',
    },
    {
        id: 'design',
        icon: 'diamond',
        label: 'Design',
        headline: 'Make it unforgettable',
        services: ['UI/UX Design', 'Branding & Identity', 'Design Systems', 'Prototyping'],
        href: '/services/design',
        startingFrom: '$299',
    },
    {
        id: 'intelligence',
        icon: 'circle',
        label: 'Intelligence',
        headline: 'Automate the impossible',
        services: ['AI Integration', 'Automation Workflows', 'Chatbots & Agents', 'API Development'],
        href: '/services/intelligence',
        startingFrom: '$499',
    },
    {
        id: 'infrastructure',
        icon: 'triangle',
        label: 'Infrastructure',
        headline: 'Ship fast, stay stable',
        services: ['DevOps & Cloud Setup', 'Performance Optimization', 'Maintenance Retainers', 'Security Audits'],
        href: '/services/infrastructure',
        startingFrom: '$299',
    },
]

export const PROCESS_STEPS = [
    {
        number: '01',
        label: 'Discover',
        description: 'Understand your goals, users, and scope. We ask the questions others skip.',
    },
    {
        number: '02',
        label: 'Design',
        description: 'Wire, prototype, and validate direction fast. No surprises at handoff.',
    },
    {
        number: '03',
        label: 'Build',
        description: 'Code, test, and iterate. Shipped in sprints, not quarters.',
    },
    {
        number: '04',
        label: 'Launch',
        description: 'Deploy, hand off, and stay available. We don\'t disappear after go-live.',
    },
]

export const WHY_BQL = [
    {
        stat: '72hr',
        label: 'First response',
        description: 'Guaranteed. Usually much faster.',
    },
    {
        stat: '🌐',
        label: 'Global',
        description: 'Remote-first, async-friendly, timezone-flexible.',
    },
    {
        stat: '4×',
        label: 'Full-stack',
        description: 'One studio across all disciplines. No handoff friction.',
    },
    {
        stat: '0',
        label: 'Hidden costs',
        description: 'Fixed pricing, clear scope, no surprises.',
    },
]

export const TESTIMONIALS: {
    quote: string
    name: string
    role: string
    company: string
}[] = [
        {
            quote: "BQL delivered exactly what they promised — on time, on budget, and with zero drama. Our conversion rate jumped 40% after the redesign.",
            name: "Priya Sharma",
            role: "Founder",
            company: "NovaPay",
        },
        {
            quote: "Working with BQL felt like having an in-house engineering team. Direct communication, fast iterations, and code quality that made our CTO smile.",
            name: "James Rodriguez",
            role: "CTO",
            company: "Metricflow",
        },
        {
            quote: "They took our messy MVP and turned it into a product investors actually wanted to fund. The AI chatbot alone saved us 20 support hours per week.",
            name: "Aisha Okonkwo",
            role: "CEO",
            company: "LearnLoop",
        },
    ]

export const PROJECTS: {
    slug: string
    title: string
    type: string
    year: string
    description: string
    tags: string[]
    image: string
    featured: boolean
}[] = [
        {
            slug: 'novapay-dashboard',
            title: 'NovaPay — Payment Dashboard',
            type: 'Web App',
            year: '2025',
            description: 'Full-stack payment analytics dashboard with real-time transaction monitoring, fraud detection, and multi-currency support.',
            tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe'],
            image: '',
            featured: true,
        },
        {
            slug: 'metricflow-mobile',
            title: 'Metricflow — Analytics App',
            type: 'Mobile',
            year: '2025',
            description: 'Cross-platform analytics app for SaaS founders. Real-time metrics, cohort analysis, and push alerts for critical KPI changes.',
            tags: ['React Native', 'Expo', 'GraphQL', 'AWS'],
            image: '',
            featured: true,
        },
        {
            slug: 'learnloop-ai',
            title: 'LearnLoop — AI Tutor Bot',
            type: 'AI',
            year: '2025',
            description: 'LLM-powered educational chatbot that adapts to student learning styles. RAG pipeline with curriculum-aware context.',
            tags: ['Python', 'OpenAI', 'RAG', 'Next.js'],
            image: '',
            featured: false,
        },
        {
            slug: 'stratos-brand',
            title: 'Stratos — Brand Identity',
            type: 'Design',
            year: '2025',
            description: 'Complete brand identity for a climate-tech startup — logo, palette, typography, icon set, and brand guidelines document.',
            tags: ['Figma', 'Brand Strategy', 'Identity'],
            image: '',
            featured: false,
        },
    ]

export const FOOTER_LINKS = [
    {
        heading: 'Work',
        links: [
            { label: 'Portfolio', href: '/work' },
            { label: 'Case Studies', href: '/work' },
        ],
    },
    {
        heading: 'Studio',
        links: [
            { label: 'Services', href: '/services' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
        ],
    },
    {
        heading: 'Connect',
        links: [
            { label: 'LinkedIn', href: 'https://linkedin.com/company/blackquantumlabs' },
            { label: 'Twitter / X', href: 'https://x.com/blackquantumlabs' },
            { label: 'Upwork', href: '#' },
        ],
    },
]