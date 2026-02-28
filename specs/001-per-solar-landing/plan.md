# Implementation Plan: PER Premium Solar Landing Page

**Branch**: `001-per-solar-landing` | **Date**: 2026-02-28 | **Spec**: [spec.md](file:///d:/Client%20Projects/Per_Website/specs/001-per-solar-landing/spec.md)
**Input**: Feature specification from `/specs/001-per-solar-landing/spec.md`

## Summary

Build a premium, SEO-optimized, secure single-page landing site for Photon Engineering Realm (PER) using Next.js 15 App Router, TypeScript, and Tailwind CSS, deployed on Vercel. The page presents PER's brand identity, 8 engineering services, corporate values, target industries, and contact information in a minimal modern layout. All content is statically generated for maximum performance.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 20+
**Primary Dependencies**: Next.js 15 (App Router), Tailwind CSS 4, next/font (Inter)
**Storage**: N/A (static site, no database)
**Testing**: Lighthouse CI (performance/SEO/accessibility audits), ESLint, TypeScript strict mode
**Target Platform**: Web (all modern browsers), deployed on Vercel Edge CDN
**Project Type**: Static website (SSG)
**Performance Goals**: Lighthouse Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 90, LCP < 2.5s, CLS < 0.1, INP < 200ms
**Constraints**: Total page weight < 1.5MB, no horizontal overflow on 320px–2560px viewports, security headers A+ rating
**Scale/Scope**: 1 page (single landing page), 9 sections, 8 service cards, responsive across mobile/tablet/desktop

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| # | Principle | Status | Evidence |
|---|-----------|--------|----------|
| I | SEO & Performance First | ✅ PASS | SSG rendering, JSON-LD structured data, meta tags via Metadata API, next-sitemap, semantic HTML, image optimization planned |
| II | Premium Design Language | ✅ PASS | Tailwind CSS enforced, restrained color palette, Inter font, minimal/modern aesthetic specified |
| III | Phased Implementation | ✅ PASS | Tasks will be organized into strict phases, one phase per prompt |
| IV | Phase-Driven Documentation | ✅ PASS | Plan, research, data-model, contracts, quickstart all generated as phase artifacts |
| V | Mandatory Bug Testing | ✅ PASS | Build verification, Lighthouse audits, responsive checks planned per phase |
| VI | Constitution Reinforcement | ✅ PASS | Will re-read constitution after each phase completion |
| VII | Zero Hallucinations | ✅ PASS | All content sourced from spec and www.per.com.pk research, no assumptions |
| VIII | Tech Stack Alignment | ✅ PASS | Next.js 15 App Router, TypeScript, Tailwind CSS, Vercel deployment, SSG default |

## Project Structure

### Documentation (this feature)

```text
specs/001-per-solar-landing/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── seo-contract.md  # SEO/metadata contract
├── checklists/          # Quality checklists
│   └── requirements.md
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx           # Root layout with metadata, fonts, global styles
│   ├── page.tsx             # Landing page (SSG)
│   ├── robots.ts            # Dynamic robots.txt generation
│   ├── sitemap.ts           # Dynamic sitemap generation
│   └── globals.css          # Tailwind directives + custom CSS variables
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky navigation bar
│   │   └── Footer.tsx       # Footer with quick links, services, socials
│   ├── sections/
│   │   ├── Hero.tsx         # Full-screen hero with brand + CTA
│   │   ├── Services.tsx     # 8 service cards grid
│   │   ├── WhyChooseUs.tsx  # 4 value pillars
│   │   ├── Industries.tsx   # 4 target industries
│   │   ├── About.tsx        # Company introduction
│   │   └── Contact.tsx      # CTA + contact info + social links
│   └── ui/
│       ├── SectionWrapper.tsx  # Reusable section with scroll animation
│       ├── ServiceCard.tsx     # Individual service card component
│       └── AnimatedEntry.tsx   # Intersection Observer animation wrapper
├── lib/
│   ├── constants.ts         # All PER content data (services, industries, values)
│   ├── metadata.ts          # SEO metadata configuration
│   └── structured-data.ts   # JSON-LD schema generators
├── types/
│   └── index.ts             # TypeScript interfaces for Service, Industry, etc.
next.config.ts               # Security headers, image optimization config
tsconfig.json                # TypeScript strict configuration
```

**Structure Decision**: Next.js 15 App Router single-project structure. All components organized by function (layout, sections, ui). Content data externalized to `lib/constants.ts` for maintainability. SEO utilities in `lib/` for clean separation.

## Implementation Phases

### Phase 1: Project Initialization & Foundation
- Initialize Next.js 15 project with App Router, TypeScript, Tailwind CSS
- Configure `next.config.ts` with security headers (CSP, X-Frame-Options, etc.)
- Configure Tailwind CSS 4 design system tokens via `@theme` in `globals.css`
- Set up root `layout.tsx` with metadata, fonts (Inter via next/font), global styles
- Create `globals.css` with Tailwind directives and CSS variables
- Create TypeScript types (`types/index.ts`)
- Create content data constants (`lib/constants.ts`)
- Create SEO utilities (`lib/metadata.ts`, `lib/structured-data.ts`)
- Create `robots.ts` and `sitemap.ts`
- Verify: `npm run build` succeeds, no lint errors

### Phase 2: Navbar & Footer Layout Components
- Build `Navbar.tsx` — sticky, transparent, responsive hamburger menu
- Build `Footer.tsx` — quick links, services, social media icons
- Integrate into `layout.tsx`
- Verify: responsive layout, all links functional

### Phase 3: Hero Section
- Build `Hero.tsx` — full-screen, brand name, tagline, CTA button
- Implement hero background (gradient or image with optimization)
- Scroll indicator animation
- Verify: responsive, CTA visible, LCP optimized

### Phase 4: Services Section
- Build `SectionWrapper.tsx` and `AnimatedEntry.tsx` for scroll animations
- Build `ServiceCard.tsx` component
- Build `Services.tsx` — 8 service cards in responsive grid
- Verify: all 8 services render, hover effects, responsive stacking

### Phase 5: Why Choose Us & Industries Sections
- Build `WhyChooseUs.tsx` — 4 value pillars with icons
- Build `Industries.tsx` — 4 industry sectors
- Verify: content accuracy, responsive layout, animations

### Phase 6: About & Contact Sections
- Build `About.tsx` — company introduction
- Build `Contact.tsx` — email, phone, address, social links, CTA
- Verify: all contact links functional (mailto, tel, social), responsive

### Phase 7: SEO Finalization & Performance Optimization
- Add JSON-LD structured data to page
- Verify all meta tags, Open Graph, Twitter Cards
- Optimize images (WebP/AVIF)
- Inline critical CSS, defer non-critical
- Run full Lighthouse audit suite
- Verify: SEO ≥ 95, Performance ≥ 90, Accessibility ≥ 90

### Phase 8: Security Hardening & Final Polish
- Verify security headers on Vercel deployment
- Cross-browser and cross-device testing
- Final animation polish and spacing review
- Generate phase completion documentation
- Verify: security headers A+, no horizontal overflow, 60fps animations

## Complexity Tracking

> No constitution violations detected. No complexity justifications needed.
