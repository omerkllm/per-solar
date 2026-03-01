# Phase 0: QA, SEO, & Constitution Audit Strategy

**Feature Branch**: `002-ui-style-refresh`

Based on the requirement to ensure the site is fully optimized for SEO, adheres strictly to the Constitution, and is free from bugs or unnecessary code, we have outlined the following audit strategy.

## 1. SEO & Performance Audit (Constitution Principle I)

*   **Meta Tags & OpenGraph**: Ensure the root `layout.tsx` and any `page.tsx` emit full, correct meta tags (Title, Description, Canonical URL, OpenGraph Image, Twitter Cards).
*   **Semantic HTML**: Ensure only **one `<h1>` tag** exists per page. Ensure all major sections use semantic tags (`<section>`, `<main>`, `<nav>`, `<footer>`) rather than generic `<div>` wrappers.
*   **Image Optimization**: Verify all images have standard `alt` tags filled with descriptive text. Confirm that all instances of native `<img />` tags have been replaced with Next.js `<Image />` properly configured for WebP/AVIF delivery.
*   **Lighthouse Goals**: Target 95+ SEO and 90+ Performance globally. We will perform audits on Desktop and Mobile viewports for LCP (< 2.5s) and CLS (< 0.1).
*   **Sitemap & Robots**: Confirm `sitemap.ts` and `robots.ts` exist and are functioning securely.

## 2. Bug Testing & Code Health (Constitution Principle V)

*   **Responsive Layout Validation**:
    *   Verify the Navbar behaves correctly on Mobile vs Desktop (Hamburger menu functionality).
    *   Ensure Hero, Services, Why Us, Industries, and Stats sections do not exhibit horizontal scrolling (x-overflow) on narrow screens (320px - 768px).
*   **Faulty/Unnecessary Code Removal**:
    *   Audit unused imports (e.g., specific `lucide-react` icons, unused React hooks).
    *   Ensure dead code (like the deprecated `Contact.tsx` component which was absorbed into the Footer) is fully removed from the component hierarchy and filesystem to reduce bundle size.
*   **Link Integrity**: Verify all anchor links (`href="#hero"`, `#services`, etc.) correctly scroll to the designated sections. Connect placeholder links to accurate targets.

## 3. Constitution & Tech Stack Check (Principles VI & VIII)

*   **Tailwind Architecture**: Ensure we are strictly using Tailwind utility classes and have minimized arbitrary pixel values where standard spacing scales (`p-4`, `gap-6`) are sufficient.
*   **Build Verification**: The codebase MUST compile smoothly. A strict `npm run build` and `npm run lint` phase will be executed to guarantee zero TypeScript or ESLint errors exist prior to deployment.
*   **Security Headers**: Confirm `next.config.ts` has strictly defined X-XSS-Protection, X-Frame-Options, X-Content-Type-Options, and robust CSP policies.

## Decision Summary
- **Decision**: Implement a 3-tier matrix audit (SEO, Layout/Bugs, Code Health) before finalizing the frontend package.
- **Rationale**: Meets Constitution Principles I, II, V, and VIII, ensuring absolute parity with the premium constraints while excising dead code or hidden structural bugs.
