# Agent Guidelines — Black Quantum Labs

## Documentation Index

Fetch the complete documentation index at: https://docs.langchain.com/llms.txt
Use this file to discover all available pages before exploring further.

# Use docs programmatically

Our documentation includes several ways to be used programmatically through AI assistants:

### LangChain MCP Server
The LangChain docs MCP server is available at:
`https://docs.langchain.com/mcp`

Once connected, query for information about LangChain, LangGraph, and LangSmith.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project Overview

Next.js 16 App Router project for Black Quantum Labs — a digital studio website. Stack: Next.js 16, React 19, TypeScript 5, Tailwind CSS v4, Framer Motion, Three.js (React Three Fiber), Lenis (smooth scroll), Nodemailer.

## Build / Lint / Dev Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint (eslint-config-next with TypeScript rules)
```

**No test framework is currently configured.** If adding tests, use Vitest with React Testing Library.

## Pages

```
app/
  page.tsx                      # Home (Hero, SocialProofBar, StatsBar, TrustedBy, ServicesOverview, Process, ProcessNarrative, WhyBQL, CTABanner)
  about/page.tsx                # About page
  services/page.tsx             # Services hub with cluster nav + FAQ
  services/product/page.tsx     # Product service detail
  services/design/page.tsx      # Design service detail
  services/intelligence/page.tsx # AI/Intelligence service detail
  services/infrastructure/page.tsx # Infrastructure service detail
  work/page.tsx                 # Work portfolio
  work/[slug]/page.tsx          # Case study detail
  contact/page.tsx               # Contact form (2-step)
  pricing/page.tsx               # Pricing tiers + add-ons + FAQ
  not-found.tsx                  # 404 page
  api/contact/route.ts          # Contact form API
```

## TypeScript

- **Strict mode enabled** (`tsconfig.json`).
- Use explicit types for props, function parameters, and return values.
- Prefer `interface` for object shapes; use `type` for unions/intersections.
- Avoid `any` — use `unknown` with type narrowing instead.
- Import types with `import type { Foo } from '...'` for tree-shaking.
- **NO `require()` inside components** — use proper ES imports.
- **No `Math.random()` inside `useMemo`** — use seeded PRNG or `useRef` pattern.
- **No `setState` inside `useEffect`** except for subscriptions — use derived state or key-based remounting instead.

## File & Directory Conventions

```
app/                    # Next.js App Router pages
  layout.tsx            # Root layout (metadata, providers)
  globals.css           # Global styles + CSS custom properties + design tokens
  not-found.tsx         # 404 page (use client for animations)
  [route]/page.tsx      # Route segments

components/
  layout/               # Nav, Footer, MobileMenu, LenisProvider, PageTransition
  sections/             # Page sections (Hero, StatsBar, TrustedBy, ProcessNarrative, etc.)
  ui/                   # Reusable UI components (Button, ScrollToTop, AnimatedCounter, etc.)
  three/                # Three.js / React Three Fiber components

constants/              # Site-wide constants (SITE config, NAV_LINKS, SERVICE_CLUSTERS, etc.)
lib/                    # Utilities (fonts, motion variants, cn() helper, hooks)
```

- **Default exports** for page components and layout wrappers; **named exports** for shared utilities.
- One component per file; filename matches the component name.
- Comment line at top of each file: `// path/to/file.tsx`
- Client components: add `'use client'` only when hooks/browser APIs are needed.

## Design System

### Design Tokens (CSS Custom Properties)
All tokens are in `app/globals.css` under `:root`. **Never hardcode color values — always use CSS variables.**

| Token category | Examples |
|---|---|
| Backgrounds | `--void`, `--deep-space`, `--quantum-slate`, `--dark-matter` |
| Accents | `--plasma-cyan`, `--quantum-violet`, `--signal-green`, `--ion-purple` |
| Text | `--pure-signal`, `--star-white`, `--muted-nebula`, `--ghost-text` |
| Semantic | `--bg-primary`, `--text-body`, `--border-card`, `--accent-cyan` |
| Glows | `--glow-cyan`, `--glow-violet`, `--glow-green`, `--glow-card-hover` |
| Typography | `--text-xs` (12px) through `--text-5xl` (90px) — Perfect Fourth scale |
| Spacing | `--s-1` (8px) through `--s-10` (128px) — 8pt grid |
| Radius | `--radius-xs` (4px) through `--radius-xl` (32px), `--radius-full` |
| Z-index | `--z-base` through `--z-cursor` |

### Utility Classes
`.gradient-text`, `.gradient-border` (animated), `.dot-grid`, `.badge`, `.badge-cyan`, `.badge-green`, `.card`, `.glass`, `.section`, `.section-sm`, `.section-lg`, `.container`, `.divider`

### Inline Styles vs Tailwind
- Use CSS variables with `style={{ ... }}` for component-specific, dynamic, or non-reusable styles.
- Use Tailwind classes for layout, spacing, and responsive utilities.
- Use `cn()` from `@/lib/utils` to merge conditional classes.
- Use `badge` class for small labels (don't hardcode tag pill styles).
- Use semantic tokens like `--text-primary` instead of hardcoded hex values.

### Typography Scale (Perfect Fourth — 1.333)
`--text-xs: 12px` → `--text-sm: 14px` → `--text-base: 16px` → `--text-md: 18px` → `--text-lg: 21px` → `--text-xl: 28px` → `--text-2xl: 38px` → `--text-3xl: 50px` → `--text-4xl: 67px` → `--text-5xl: 90px`

## Naming Conventions

| Thing          | Convention                          | Example                          |
|----------------|-------------------------------------|----------------------------------|
| Components     | PascalCase                          | `MagneticButton`, `CTABanner`    |
| Variables      | camelCase                           | `scrollY`, `hasStarted`         |
| Constants      | SCREAMING_SNAKE_CASE for values    | `WORD_INTERVAL`, `SITE`         |
| CSS vars       | kebab-case with semantic prefixes   | `--plasma-cyan`, `--glow-cyan`  |
| CSS classes    | kebab-case utility classes          | `.gradient-text`, `.dot-grid`   |
| Route params   | camelCase                           | `app/work/[slug]/page.tsx`       |
| File names     | PascalCase for components           | `Button.tsx`, `ScrollToTop.tsx` |

## Imports

- **Absolute imports via `@/` alias** (points to root).
- **Order**: external libs → internal imports (`@/`), then relative.
- Group: `import type` separately from runtime imports when mixing.
- Example:
  ```ts
  import type { Metadata } from 'next'
  import Link from 'next/link'
  import { cn } from '@/lib/utils'
  import Button from '@/components/ui/Button'
  ```

## Hooks (`lib/hooks.ts`)

| Hook | Purpose |
|---|---|
| `useScrollReveal` | IntersectionObserver for scroll-triggered animations |
| `useInView` | Simple in-view detection with threshold |
| `useScrolled` | Boolean for whether page is scrolled past threshold |
| `useCountUp` | Animated number counter (triggered by boolean) |
| `useScrollytelling` | Multi-step scroll tracking via IntersectionObserver |
| `useMediaQuery` | Reactive media query matching |
| `useLocalStorage` | Typed localStorage with SSR safety |

## Error Handling

- API routes: wrap in `try/catch`, return `NextResponse.json({ error: '...' }, { status: ... })`.
- Validate request body fields before processing.
- Log errors server-side with `console.error()`.
- Client-side: handle async operations with proper loading/error states.

## Next.js 16 Specifics

- **Metadata API**: export `metadata` or `generateMetadata` from layout/page files.
- **Server Components**: default; add `'use client'` only when needed.
- **Dynamic Routes**: `generateStaticParams()` for static generation.
- **API Route Handlers**: use `NextRequest` / `NextResponse` from `next/server`.
- **Images**: use `next/image` for optimized images.
- **Font Loading**: use `next/font/google` — configured in `lib/fonts.ts`.
- **Page metadata**: if a page uses client components, wrap the content in a client component and export metadata from the server wrapper page.

## API Design

- Route handlers live in `app/api/<resource>/route.ts`.
- Support standard methods: `GET`, `POST`, etc.
- Validate input; return appropriate HTTP status codes.
- Keep sensitive config in environment variables (`.env.local`).

## Environment Variables

```
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=user@example.com
SMTP_PASS=password
CONTACT_EMAIL=hello@blackquantumlabs.com
```
Never commit `.env.local` — use `.env.local.example` for documentation.

## Accessibility

- Use semantic HTML (`<main>`, `<nav>`, `<section>`, `<footer>`).
- Add `aria-hidden="true"` to decorative elements.
- Ensure color contrast meets WCAG AA (check accent-on-void combinations).
- `cursor: none` is used with a custom cursor — ensure all interactive elements have visible focus states (`:focus-visible`).
- Support `prefers-reduced-motion` — CSS reset in `globals.css`.

## Performance Notes

- Three.js components are dynamically imported with `ssr: false`.
- Particle effects should be subtle and not impact scroll performance.
- Use `React.memo` or `useMemo` for expensive computations in client components.
- Images should use `next/image` with proper `sizes` attributes.
- **No `Math.random()` in `useMemo`** — use seeded PRNG for deterministic particle generation.
