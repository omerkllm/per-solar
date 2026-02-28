# Research: PER Premium Solar Landing Page

**Branch**: `001-per-solar-landing` | **Date**: 2026-02-28
**Phase**: 0 — Research & Technical Decisions

## Decision 1: Framework & Rendering Strategy

**Decision**: Next.js 15 with App Router using Static Site Generation (SSG)

**Rationale**:
- Constitution Principle VIII mandates Next.js 15 App Router
- A single landing page with no dynamic content is a perfect SSG candidate
- SSG delivers best possible Lighthouse Performance scores (pre-rendered HTML at edge)
- Vercel natively optimizes SSG deployments with global CDN distribution
- `generateStaticParams` and static `metadata` exports enable zero-runtime SEO

**Alternatives considered**:
- Server-Side Rendering (SSR): Rejected — no dynamic data to necessitate SSR overhead
- Client-Side Rendering (SPA): Rejected — poor SEO, slow First Contentful Paint
- Plain HTML/CSS: Rejected — violates Constitution Principle VIII tech stack mandate

## Decision 2: Styling Framework

**Decision**: Tailwind CSS 4

**Rationale**:
- Constitution Principle II explicitly mandates Tailwind CSS
- Tailwind 4 uses CSS-first configuration via `@theme` in CSS files
- Utility-first approach enforces design consistency at the class level
- Tree-shaking produces minimal CSS bundle (only used utilities shipped)
- Built-in responsive utilities (`sm:`, `md:`, `lg:`, `xl:`) handle all breakpoints

**Alternatives considered**:
- Vanilla CSS: Rejected — mandated by constitution to use Tailwind
- CSS Modules: Rejected — less design system enforcement than Tailwind
- Styled Components: Rejected — runtime CSS-in-JS harms performance

## Decision 3: Typography

**Decision**: Inter via `next/font/google`

**Rationale**:
- Inter is a premium, modern sans-serif designed for screens
- `next/font` provides zero-layout-shift font loading (CLS = 0)
- Self-hosted by Next.js (no external network requests to Google Fonts)
- Excellent readability at all sizes with clear weight hierarchy
- Widely used in premium/minimal designs

**Alternatives considered**:
- Outfit: Strong candidate, slightly less established
- Roboto: Too generic, associated with Material Design
- System fonts: Inconsistent cross-platform rendering, not premium enough

## Decision 4: SEO Implementation Strategy

**Decision**: Next.js Metadata API + JSON-LD + native App Router routes (`robots.ts`, `sitemap.ts`)

**Rationale**:
- Next.js 15 Metadata API provides type-safe, static metadata exports
- JSON-LD structured data provides rich search results (Organization, LocalBusiness, Service schemas)
- `robots.ts` and `sitemap.ts` are native App Router conventions
- NAP (Name, Address, Phone) consistency enforced through centralized `lib/constants.ts`
- Open Graph and Twitter Card meta tags handled natively by Metadata API

**Alternatives considered**:
- next-seo library: Rejected — Next.js 15 Metadata API makes this redundant
- Manual `<head>` management: Rejected — error-prone, not type-safe
- Third-party SEO plugins: Rejected — unnecessary complexity for a static site

## Decision 5: Security Headers Configuration

**Decision**: Custom security headers in `next.config.ts` via `headers()` function

**Rationale**:
- Vercel respects `headers()` config for edge-level header injection
- Enables CSP, X-Frame-Options (DENY), X-Content-Type-Options (nosniff),
  Referrer-Policy (strict-origin-when-cross-origin), Permissions-Policy
- No server middleware needed for a static site
- Achievable A+ on securityheaders.com

**Alternatives considered**:
- Vercel.json headers: Works but `next.config.ts` is more maintainable with code
- Middleware headers: Rejected — adds serverless function invocation to every request
- Cloudflare Workers: Rejected — not deploying to Cloudflare

## Decision 6: Image Optimization

**Decision**: Next.js `<Image>` component with WebP/AVIF automatic optimization

**Rationale**:
- Next.js Image component provides automatic format negotiation (WebP/AVIF)
- Lazy loading built-in for below-the-fold images
- Automatic `width`/`height` attribute injection prevents CLS
- Vercel's image optimization API handles on-the-fly resizing
- Hero image will use `priority` prop to optimize LCP

**Alternatives considered**:
- Manual `<img>` with srcset: More work, less optimization
- External CDN (Cloudinary, Imgix): Unnecessary vendor dependency
- SVG-only approach: Not suitable for all visual needs

## Decision 7: Animation Strategy

**Decision**: Intersection Observer API with CSS transitions (no animation library)

**Rationale**:
- Constitution Principle II mandates subtle, purposeful animations only
- Native Intersection Observer is zero-dependency and performant
- CSS transitions (opacity, transform) are GPU-accelerated for 60fps
- A custom `AnimatedEntry` wrapper component provides reusable scroll-triggered animations
- No heavy animation library needed for fade/slide/scale effects

**Alternatives considered**:
- Framer Motion: Feature-rich but adds ~30KB to bundle, overkill for subtle effects
- GSAP: Powerful but heavy, designed for complex animations we don't need
- AOS library: Adds dependency for what Intersection Observer does natively
- CSS-only animations: Limited, no scroll triggering without JS

## Decision 8: Content Data Architecture

**Decision**: Centralized `lib/constants.ts` with typed arrays for all content

**Rationale**:
- All 8 services, 4 industries, 4 values, contact info in one typed file
- TypeScript interfaces (`types/index.ts`) enforce data shape
- Single source of truth — easy to update content without touching components
- No CMS needed for a single landing page
- Traceable to spec requirements (Zero Hallucinations principle)

**Alternatives considered**:
- CMS (Contentful, Sanity): Overkill for static content, adds complexity
- MDX files: No markdown content structure needed
- JSON files: Less type safety than TypeScript constants
- Inline content in components: Harder to maintain, duplicates data

## Decision 9: Color Palette Strategy

**Decision**: Dark-themed, restrained palette with 3 base colors + accent

**Rationale**:
- Constitution Principle II mandates restrained palette (3–4 colors)
- Dark theme conveys premium/modern engineering brand identity
- Proposed palette:
  - **Background**: Deep navy/charcoal (`#0a0f1c`, `#111827`)
  - **Surface**: Slightly lighter dark (`#1e293b`)
  - **Text**: White/light gray (`#f8fafc`, `#94a3b8`)
  - **Accent**: Solar amber/gold (`#f59e0b`, `#eab308`) — ties to solar energy brand
- Amber/gold accent evokes solar energy, warmth, and premium quality

**Alternatives considered**:
- Light theme: Less premium feel for engineering/solar company
- Blue accent: Generic, doesn't tie to solar brand identity
- Green accent: Environmental but doesn't stand out as premium
