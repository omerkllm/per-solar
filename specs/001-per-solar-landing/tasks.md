# Tasks: PER Premium Solar Landing Page

**Input**: Design documents from `/specs/001-per-solar-landing/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/seo-contract.md, quickstart.md

**Tests**: Build verification, Lighthouse audits, and responsive checks are included per constitution Principle V (Mandatory Bug Testing).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story. Constitution Principle III (Phased Implementation) mandates one phase per prompt.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, tooling, and base configuration per plan.md Phase 1

- [ ] T001 Initialize Next.js 15 project with App Router, TypeScript, and Tailwind CSS in project root using `npx create-next-app@latest ./`
- [ ] T002 Configure `tsconfig.json` with strict mode, path aliases (`@/` → `src/`), and Next.js 15 recommended settings
- [ ] T003 [P] Configure `next.config.ts` with security headers (CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, HSTS) per seo-contract.md Section 6
- [ ] T004 [P] Set up Tailwind CSS design system tokens in `src/app/globals.css` using `@theme` directive — define color palette (background: #0a0f1c/#111827, surface: #1e293b, text: #f8fafc/#94a3b8, accent: #f59e0b/#eab308), typography scale, and spacing units per research.md Decision 9
- [ ] T005 [P] Configure Inter font via `next/font/google` in `src/app/layout.tsx` with display swap and variable font weights (400, 500, 600, 700)
- [ ] T006 [P] Create TypeScript interfaces in `src/types/index.ts` for all entities: Service, Industry, ValuePillar, ContactChannel, SocialLink, NavItem per data-model.md
- [ ] T007 [P] Create content data constants in `src/lib/constants.ts` — all 8 services, 4 industries, 4 value pillars, 6 contact channels, 3 social links, 5 nav items with data sourced from spec.md and data-model.md
- [ ] T008 [P] Create SEO metadata configuration in `src/lib/metadata.ts` — title tag, meta description, canonical URL, Open Graph tags, Twitter Card tags per seo-contract.md Sections 1–3
- [ ] T009 [P] Create JSON-LD structured data generators in `src/lib/structured-data.ts` — Organization, LocalBusiness, and Service schemas per seo-contract.md Section 4
- [ ] T010 [P] Create `src/app/robots.ts` exporting robots metadata per seo-contract.md Section 7
- [ ] T011 [P] Create `src/app/sitemap.ts` exporting sitemap metadata per seo-contract.md Section 8
- [ ] T012 Set up root `src/app/layout.tsx` with global metadata export (from lib/metadata.ts), Inter font class application, JSON-LD script injection (from lib/structured-data.ts), Tailwind globals import, and semantic `<html>` + `<body>` structure
- [ ] T013 Create base `src/app/page.tsx` with placeholder content and static metadata export, verify `npm run build` succeeds with zero errors
- [ ] T014 Run verification: `npm run build` passes, `npm run lint` passes, dev server starts at localhost:3000, TypeScript strict mode active with no errors

**Checkpoint**: Foundation ready — project builds and runs with correct fonts, colors, metadata, structured data, and security headers configured. All user story implementation can now begin.

---

## Phase 2: User Story 1 — First Impression & Brand Discovery (Priority: P1) 🎯 MVP

**Goal**: Visitors see a premium, full-screen hero section with PER brand identity, tagline, value proposition, and CTA button

**Independent Test**: Load the page and verify hero displays brand name, tagline "Realm Beyond Possible", value proposition, and CTA button "Get a Free Consultation"

**Maps to**: spec.md US1, FR-001, FR-009, FR-032–037, SC-018–020

### Implementation for User Story 1

- [ ] T015 [US1] Create `src/components/ui/SectionWrapper.tsx` — reusable section container with semantic `<section>` element, section ID prop, consistent padding/max-width, and optional background variant prop
- [ ] T016 [US1] Create `src/components/ui/AnimatedEntry.tsx` — Intersection Observer wrapper component that applies fade-in + slide-up CSS transition on viewport entry, with configurable delay and threshold props
- [ ] T017 [US1] Create `src/components/sections/Hero.tsx` — full-viewport height hero section with: H1 containing "Photon Engineering Realm" (per seo-contract.md heading hierarchy), tagline "Realm Beyond Possible", value proposition paragraph (FR-009), primary CTA button "Get a Free Consultation" linking to #contact, scroll-down indicator animation, dark gradient background per research.md Decision 9
- [ ] T018 [US1] Integrate Hero.tsx into `src/app/page.tsx` as the first section
- [ ] T019 [US1] Verify Phase 2: hero renders full-screen on desktop/tablet/mobile, CTA button is clickable, H1 is present in DOM, text is readable on all viewports (320px–2560px), animations are subtle (fade/slide only), no horizontal overflow

**Checkpoint**: User Story 1 is fully functional — visitors see a premium hero section with PER branding and CTA.

---

## Phase 3: User Story 6 — Smooth Navigation (Priority: P2, but needed early)

**Goal**: Visitors can navigate between sections using a sticky navbar with smooth scrolling

**Independent Test**: Click each nav link and verify smooth scroll to the correct section anchor

**Maps to**: spec.md US6, FR-007, FR-008, FR-011, SC-015–016

> **Note**: Navigation is implemented early (before other sections) because it is shared infrastructure that all subsequent sections depend on for anchor linking.

### Implementation for User Story 6

- [ ] T020 [US6] Create `src/components/layout/Navbar.tsx` — sticky/fixed navigation bar with: PER logo/brand text, nav links from constants.ts NavItem[] data (Home, Services, Why Us, Industries, Contact), smooth-scroll `onClick` handler using `scrollIntoView({ behavior: 'smooth' })`, transparent-to-solid background transition on scroll, responsive hamburger menu toggle for mobile (< 768px), `<nav>` semantic element, all anchor links with descriptive text (FR-021)
- [ ] T021 [US6] Create `src/components/layout/Footer.tsx` — footer with: quick links (Home, Services, Contact, Join Us), services directory listing all 8 services, social media icon links (Instagram, LinkedIn, Facebook) opening in new tabs with `rel="noopener noreferrer"` (FR-006, FR-029), `<footer>` semantic element, CTA text "Build your dream project with PER", email/phone/address display
- [ ] T022 [US6] Integrate Navbar.tsx and Footer.tsx into `src/app/layout.tsx` wrapping the `{children}` content, ensure Navbar renders above `<main>` and Footer below
- [ ] T023 [US6] Verify Phase 3: navbar is sticky on scroll, all nav links smooth-scroll to correct anchors, hamburger menu works on mobile, footer links are functional, social links open in new tabs, no horizontal overflow

**Checkpoint**: User Story 6 is functional — visitors can navigate between sections via sticky navbar.

---

## Phase 4: User Story 2 — Exploring Services (Priority: P1)

**Goal**: Visitors see all 8 engineering services displayed as visually distinct cards with titles, descriptions, and icons

**Independent Test**: Scroll to Services section and verify all 8 services render with correct data from constants.ts

**Maps to**: spec.md US2, FR-002, FR-010, FR-032–037, SC-002, SC-018–020

### Implementation for User Story 2

- [ ] T024 [US2] Create `src/components/ui/ServiceCard.tsx` — individual service card component accepting Service type prop, displaying icon, title (H3), and description, with hover scale/glow effect, dark surface background per design tokens
- [ ] T025 [US2] Create `src/components/sections/Services.tsx` — services section with: H2 "Our Services", responsive grid layout (4×2 on desktop, 2×4 on tablet, 1×8 on mobile), renders ServiceCard for each of the 8 services from constants.ts, section ID `#services`, wrapped in SectionWrapper and AnimatedEntry
- [ ] T026 [US2] Integrate Services.tsx into `src/app/page.tsx` after Hero section
- [ ] T027 [US2] Verify Phase 4: all 8 services render with correct titles/descriptions from spec, hover effects work on desktop, cards stack vertically on mobile, scroll animation triggers on viewport entry, heading hierarchy is H2→H3

**Checkpoint**: User Story 2 is functional — all 8 services displayed in a responsive grid.

---

## Phase 5: User Story 3 & 4 — Values & Industries (Priority: P2)

**Goal**: Visitors see PER's 4 corporate values and 4 target industries

**Independent Test**: Scroll to "Why Choose Us" and "Industries" sections, verify all 4 values and 4 industries render with correct content

**Maps to**: spec.md US3 + US4, FR-003, FR-004, FR-010, SC-002

### Implementation for User Stories 3 & 4

- [ ] T028 [US3] Create `src/components/sections/WhyChooseUs.tsx` — values section with: H2 "Why Choose PER", 4 value pillar cards in 2×2 grid (Integrity, Expertise, Client-Centric, Sustainability) from constants.ts, each with icon, title (H3), and description, section ID `#why-choose-us`, wrapped in SectionWrapper and AnimatedEntry with staggered delays
- [ ] T029 [US4] Create `src/components/sections/Industries.tsx` — industries section with: H2 "Industries We Serve", 4 industry cards (Civic & Commercial, Power & Renewable Energy, Heavy Industry, Telecommunications) from constants.ts, each with title and description, section ID `#industries`, responsive grid layout, wrapped in AnimatedEntry
- [ ] T030 [US3] [US4] Integrate WhyChooseUs.tsx and Industries.tsx into `src/app/page.tsx` after Services section
- [ ] T031 [US3] [US4] Verify Phase 5: all 4 values render with correct content per spec, all 4 industries render correctly, responsive layout works, animations trigger on scroll, heading hierarchy maintained (H2→H3)

**Checkpoint**: User Stories 3 & 4 are functional — values and industries sections complete.

---

## Phase 6: User Story 5 — Contact & Lead Conversion (Priority: P1)

**Goal**: Visitors can contact PER via email, phone, or social media from a clear CTA section

**Independent Test**: Verify email link opens mail client, phone link initiates call on mobile, social links open correct profiles in new tabs

**Maps to**: spec.md US5, FR-005, FR-006, FR-009, FR-029, SC-015, SC-017

### Implementation for User Story 5

- [ ] T032 [US5] Create `src/components/sections/About.tsx` — company introduction section with: H2 "Build Your Dream Project with PER", company introduction paragraph (FR-009: "Where innovation and expertise come together..."), section ID `#about`, wrapped in SectionWrapper and AnimatedEntry
- [ ] T033 [US5] Create `src/components/sections/Contact.tsx` — contact/CTA section with: H2 "Contact Us", email link (`mailto:info@per.com.pk`), phone link (`tel:+923000320737`), physical address (409-E Jubilee Town, Lahore, Pakistan), social media icon links (Instagram, LinkedIn, Facebook) with `rel="noopener noreferrer"` and `target="_blank"`, CTA button "Get in Touch", section ID `#contact`
- [ ] T034 [US5] Integrate About.tsx and Contact.tsx into `src/app/page.tsx` after Industries section
- [ ] T035 [US5] Verify Phase 6: email link opens default mail client with info@per.com.pk, phone link triggers call on mobile, social links open correct URLs in new tabs, address is displayed, all links have `rel="noopener noreferrer"`, no horizontal overflow

**Checkpoint**: User Story 5 is functional — visitors can reach PER via all contact channels.

---

## Phase 7: User Story 7 — SEO Finalization (Priority: P1)

**Goal**: Page is fully optimized for search engine discovery with structured data, meta tags, and semantic markup

**Independent Test**: Validate structured data with Google Rich Results Test, check all meta tags in page source, verify heading hierarchy with no violations

**Maps to**: spec.md US7, FR-012–023, SC-006–010

### Implementation for User Story 7

- [ ] T036 [US7] Audit and finalize `src/app/layout.tsx` metadata export — verify title tag matches seo-contract.md ("Solar Panel Installation & Engineering Services in Lahore | PER"), meta description under 160 chars, canonical URL set to `https://www.per.com.pk`, Open Graph tags (og:title, og:description, og:image, og:url, og:type, og:site_name, og:locale), Twitter Card tags (twitter:card, twitter:title, twitter:description, twitter:image)
- [ ] T037 [US7] Audit and finalize JSON-LD injection in layout.tsx — verify Organization, LocalBusiness (with NAP: name=Photon Engineering Realm, address=409-E Jubilee Town Lahore PK, phone=+923000320737), and Service schemas render as valid `<script type="application/ld+json">` in page source
- [ ] T038 [US7] Audit all sections for semantic HTML5 compliance — verify `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` usage (FR-020), single `<h1>` in Hero, logical H2→H3 hierarchy per seo-contract.md Section 5, all images have descriptive alt text (FR-017)
- [ ] T039 [US7] Audit all anchor links for descriptive text (FR-021 — no "click here"), verify all internal links use proper anchor IDs, verify clean URL structure (FR-023)
- [ ] T040 [US7] Generate OG image asset (1200×630px) containing PER logo, tagline "Realm Beyond Possible", and solar imagery — save to `public/og-image.jpg`
- [ ] T041 [US7] Verify Phase 7: `npm run build` succeeds, open page source and confirm title/meta/OG/Twitter tags present, validate JSON-LD at https://search.google.com/test/rich-results, verify robots.txt at /robots.txt, verify sitemap at /sitemap.xml, run Lighthouse SEO audit targeting ≥ 95 score

**Checkpoint**: User Story 7 is complete — page is fully SEO-optimized with structured data, proper heading hierarchy, and meta tags.

---

## Phase 8: User Story 8 — Performance & Security (Priority: P1)

**Goal**: Page achieves top-tier performance scores and security header ratings

**Independent Test**: Run Lighthouse performance audit (target ≥ 90), check securityheaders.com (target A+), measure Core Web Vitals

**Maps to**: spec.md US8, FR-024–031, SC-001–005, SC-011–013

### Implementation for User Story 8

- [ ] T042 [US8] Optimize all images — ensure Next.js `<Image>` component is used everywhere with `width`/`height` props (FR-028 CLS), hero image uses `priority` prop for LCP optimization, below-the-fold images use lazy loading (FR-026), verify WebP/AVIF format negotiation
- [ ] T043 [US8] Optimize critical rendering path — verify Tailwind CSS is purged (no unused styles), ensure no render-blocking resources (FR-027), verify `next/font` prevents font CLS, check for any unnecessary JavaScript bundles
- [ ] T044 [US8] Audit security headers — verify all headers from seo-contract.md Section 6 are present in `next.config.ts` headers() output: Content-Security-Policy, X-Content-Type-Options (nosniff), X-Frame-Options (DENY), Referrer-Policy (strict-origin-when-cross-origin), Permissions-Policy, Strict-Transport-Security
- [ ] T045 [US8] Audit all external links for `rel="noopener noreferrer"` (FR-029), verify no inline event handlers or `unsafe-inline` script usage where avoidable (FR-031), verify HTTPS-only asset loading (no mixed content)
- [ ] T046 [US8] Verify Phase 8: run Lighthouse Performance audit (target ≥ 90 mobile + desktop), measure LCP < 2.5s, CLS < 0.1, INP < 200ms, total page weight < 1.5MB (SC-001–005), check securityheaders.com score (target A/A+), verify no mixed-content warnings

**Checkpoint**: User Story 8 is complete — page achieves performance ≥ 90, SEO ≥ 95, security headers A+.

---

## Phase 9: User Story 9 & Polish (Priority: P1 + Cross-Cutting)

**Goal**: Final UI polish ensuring premium, minimal design quality and cross-cutting improvements

**Independent Test**: Visual review against design quality rubric — typography consistency, whitespace ratios, color harmony, animation subtlety, responsive fidelity

**Maps to**: spec.md US9, FR-032–037, SC-014, SC-016, SC-018–020

### Implementation for User Story 9

- [ ] T047 [US9] Review and polish typography across all sections — verify consistent font sizes, weights, line heights, and letter spacing per Tailwind design tokens, ensure clear hierarchy (H1 > H2 > H3 > body > caption)
- [ ] T048 [US9] Review and polish spacing/whitespace across all sections — verify consistent use of spacing scale, generous whitespace between sections, balanced padding within cards, visual rhythm maintained throughout
- [ ] T049 [US9] Review and polish color usage — verify restrained palette (max 3–4 base colors + amber accent), no generic or clashing colors, consistent surface/background treatment, accent used purposefully for CTAs and highlights only
- [ ] T050 [US9] Review and polish animations — verify all are subtle (fade, slide, scale only), no bouncing/flashing, staggered entry delays feel natural, 60fps performance (SC-019), hover/focus/active states on all interactive elements (FR-036)
- [ ] T051 [US9] Cross-device responsive review — test on 320px, 375px, 768px, 1024px, 1440px, 2560px viewports, verify no horizontal overflow (SC-016), verify text readability at all sizes, verify touch target sizes on mobile
- [ ] T052 [US9] Run Lighthouse Accessibility audit (target ≥ 90), fix any issues: color contrast ratios, focus indicators, ARIA labels on interactive elements, alt text completeness (SC-014)
- [ ] T053 [US9] Final full-suite verification: `npm run build` succeeds, `npm run lint` passes, Lighthouse Performance ≥ 90, Lighthouse SEO ≥ 95, Lighthouse Accessibility ≥ 90, no horizontal overflow on all viewports, all links functional, all animations smooth

**Checkpoint**: All user stories complete. Page is production-ready with premium design, full SEO, top-tier performance, and security hardening.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — can start immediately
- **Phase 2 (Hero/US1)**: Depends on Phase 1 completion
- **Phase 3 (Navigation/US6)**: Depends on Phase 1 completion (can run parallel with Phase 2)
- **Phase 4 (Services/US2)**: Depends on Phase 1; benefits from Phase 2 (Hero) and Phase 3 (Navbar) for visual context
- **Phase 5 (Values+Industries/US3+US4)**: Depends on Phase 1; benefits from Phase 4
- **Phase 6 (Contact/US5)**: Depends on Phase 1; benefits from Phase 3 (Footer integration)
- **Phase 7 (SEO/US7)**: Depends on Phases 1–6 (all content must exist for SEO audit)
- **Phase 8 (Performance/US8)**: Depends on Phases 1–6 (all assets must exist for optimization)
- **Phase 9 (Polish/US9)**: Depends on ALL prior phases — final pass

### User Story Dependencies

```text
Phase 1 (Setup)
  ├──→ Phase 2 (US1: Hero) ──┐
  ├──→ Phase 3 (US6: Nav)  ──┤
  │                           ├──→ Phase 4 (US2: Services)
  │                           ├──→ Phase 5 (US3+4: Values/Industries)
  │                           └──→ Phase 6 (US5: Contact)
  │                                        │
  │                                        ▼
  │                              Phase 7 (US7: SEO) ──→ Phase 8 (US8: Perf/Security) ──→ Phase 9 (US9: Polish)
```

### Within Each Phase

- Tasks marked [P] can run in parallel
- All other tasks run sequentially in listed order
- Each phase ends with a verification task

### Parallel Opportunities

```text
# Phase 1 parallel batch:
T003, T004, T005, T006, T007, T008, T009, T010, T011  (all [P], different files)

# Phases 2 + 3 can run in parallel:
Phase 2 (Hero) || Phase 3 (Navigation)

# Phases 4 + 5 + 6 can run in parallel after Nav is integrated:
Phase 4 (Services) || Phase 5 (Values/Industries) || Phase 6 (Contact)
```

---

## Implementation Strategy

### MVP First (Phase 1 + Phase 2 Only)

1. Complete Phase 1: Setup — project builds, fonts/colors/metadata configured
2. Complete Phase 2: Hero section — visitors see PER brand identity
3. **STOP and VALIDATE**: Test hero independently, verify build + lint + responsive
4. Deploy preview to Vercel if ready

### Incremental Delivery

1. Phase 1 → Foundation ready
2. Phase 2 → Hero (MVP!) → Deploy preview
3. Phase 3 → Navigation → Deploy preview
4. Phase 4 → Services → Deploy preview
5. Phase 5 → Values + Industries → Deploy preview
6. Phase 6 → Contact → Deploy preview (content-complete!)
7. Phase 7 → SEO finalized → Deploy preview
8. Phase 8 → Performance + Security hardened → Deploy preview
9. Phase 9 → Final polish → **Production deploy** 🚀

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability per spec.md
- Constitution Principle III: ONE phase per prompt — do not implement multiple phases at once
- Constitution Principle V: Every phase ends with a verification task
- Constitution Principle VI: Re-read constitution after each phase completion
- Verify tests pass before moving to next phase
- Commit after each phase completion
