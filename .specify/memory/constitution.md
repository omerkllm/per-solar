<!--
Sync Impact Report
==================
Version change: 0.0.0 (unfilled template) → 1.0.0
Modified principles: N/A (initial population)
Added sections:
  - 8 Core Principles (I through VIII)
  - Tech Stack & Deployment Constraints
  - Development Workflow & Quality Gates
  - Governance
Removed sections: None
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ No update needed
    (Constitution Check section already references constitution file dynamically)
  - .specify/templates/spec-template.md ✅ No update needed
    (Template is generic; specs reference constitution at planning time)
  - .specify/templates/tasks-template.md ✅ No update needed
    (Phase structure already supports phased implementation and testing)
  - .specify/templates/constitution-template.md ✅ No update needed
    (Source template preserved as-is for future projects)
Follow-up TODOs: None
-->

# PER Website Constitution

## Core Principles

### I. SEO and Performance First

The site MUST be fully SEO-prioritized to rank on search engines
and drive organic traffic. Every page, component, and asset MUST be
optimized for discoverability and Core Web Vitals compliance.

- All pages MUST include complete, keyword-rich meta tags (title,
  description, canonical, Open Graph, Twitter Cards)
- Structured data (JSON-LD) MUST be implemented for Organization,
  LocalBusiness, and Service schema types
- Semantic HTML5 MUST be used throughout (`<header>`, `<nav>`,
  `<main>`, `<section>`, `<footer>`) with a single `<h1>` per page
  and logical heading hierarchy
- All images MUST have descriptive alt text and be served in modern
  formats (WebP/AVIF) with lazy-loading for below-the-fold content
- A `robots.txt` and XML `sitemap.xml` MUST be present
- The site MUST leverage edge network capabilities (Vercel Edge CDN)
  for sub-second content delivery worldwide
- Core Web Vitals targets: LCP < 2.5s, CLS < 0.1, INP < 200ms
- Lighthouse Performance score MUST be 90+ on both mobile and desktop
- Lighthouse SEO score MUST be 95+

### II. Premium Design Language

The UI MUST be polished, premium, minimal, modern, compact, and
sleek. Tailwind CSS MUST be used to enforce a strict design system.

- A restrained, harmonious color palette MUST be used (no more than
  3–4 base colors plus functional accents)
- A modern sans-serif typeface MUST be used with a clear typographic
  hierarchy (headings, subheadings, body)
- Generous whitespace and consistent spacing units MUST be applied
  throughout all sections
- All animations MUST be subtle and purposeful (fade, slide, scale)
  — no bouncing, flashing, or distracting effects
- Interactive elements MUST have clear hover/focus/active states with
  smooth transitions
- The design MUST NOT feel cluttered, generic, or templated — every
  element MUST serve a purpose

### III. Phased Implementation

The project MUST be executed in strict phases. At any one time or per
single prompt request, only one single phase is allowed to be
implemented. Multiple phases MUST NOT be output at once.

- Each phase MUST be a self-contained, deployable increment
- A phase MUST be fully completed, tested, and documented before the
  next phase begins
- Phase boundaries MUST be defined in the tasks file and respected
  during implementation
- No forward references to future-phase code are permitted — each
  phase MUST work standalone

### IV. Phase-Driven Documentation

Comprehensive documentation MUST be generated for every single phase
and feature. When a feature is implemented, a dedicated folder MUST
be created containing sub-files that document the feature's phases.

- Each feature MUST have a documentation folder under `specs/` or
  `docs/` with per-phase documentation files
- Documentation MUST include: what was implemented, files created or
  modified, configuration details, and how to verify
- The codebase MUST remain highly readable and maintainable through
  inline comments and structured documentation
- Phase completion reports MUST be generated after each phase

### V. Mandatory Bug Testing

After writing the code for any phase, tests MUST be executed or
written to check for bugs before moving on to the next request.

- Every phase MUST include a testing step before sign-off
- Testing MUST cover: build verification, visual rendering checks,
  responsive layout validation, link integrity, and SEO compliance
- Bugs discovered during testing MUST be fixed within the same phase
  — they MUST NOT be deferred to a later phase
- Test results MUST be documented as part of the phase completion
  report

### VI. Constitution Reinforcement

After the execution of each phase, the constitution file MUST be
silently re-read to ensure subsequent outputs remain strictly bound
to these rules.

- The agent MUST re-read `.specify/memory/constitution.md` after
  completing each phase
- Any deviation from these principles MUST be flagged and corrected
  before proceeding
- This constitution supersedes any conflicting instructions or
  defaults

### VII. Zero Hallucinations

There MUST be no loopholes, assumed requirements, or hallucinations.
If a requirement is unclear, a clarifying question MUST be asked
instead of guessing.

- No placeholder or assumed values are permitted — all content MUST
  be sourced from the spec or explicitly confirmed by the user
- If a design decision has multiple valid interpretations, the agent
  MUST ask the user before proceeding
- Code MUST NOT include TODO comments for unresolved decisions —
  decisions MUST be resolved first
- Every implementation choice MUST be traceable to a spec requirement
  or an explicit user instruction

### VIII. Tech Stack Alignment

All code MUST align with a modern Next.js 15 app router architecture,
utilizing static generation where appropriate, and designed for
deployment on Vercel.

- Framework: Next.js 15 with App Router (not Pages Router)
- Styling: Tailwind CSS (as mandated by Principle II)
- Rendering: Static Site Generation (SSG) preferred; Server-Side
  Rendering (SSR) only when dynamic data requires it
- Deployment target: Vercel (edge CDN, automatic HTTPS, serverless)
- TypeScript MUST be used for type safety across all source files
- All external links MUST include `rel="noopener noreferrer"`
- Security headers MUST be configured: Content-Security-Policy,
  X-Content-Type-Options, X-Frame-Options, Referrer-Policy,
  Permissions-Policy

## Tech Stack & Deployment Constraints

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript (strict mode)
- **Deployment**: Vercel (edge network, automatic HTTPS, preview
  deployments)
- **Image Optimization**: Next.js `<Image>` component with WebP/AVIF
- **Font Loading**: `next/font` for zero-layout-shift font delivery
- **SEO Tooling**: Native App Router `robots.ts`/`sitemap.ts`, JSON-LD
  structured data, meta tags via Next.js Metadata API
- **Security**: Vercel security headers via `next.config.ts`, CSP,
  HSTS, X-Frame-Options

## Development Workflow & Quality Gates

1. **Phase Planning**: Read the constitution → review the spec →
   identify the next single phase to implement
2. **Implementation**: Write code for that phase only — no multi-phase
   output
3. **Testing Gate**: Run build, lint, and visual verification. Fix all
   issues before proceeding.
4. **Documentation Gate**: Create/update phase documentation in the
   feature's dedicated folder
5. **Constitution Re-read**: Silently re-read this file to reinforce
   compliance for the next phase
6. **User Sign-off**: Present the completed phase to the user for
   approval before proceeding

Quality gates that MUST pass before any phase is considered complete:

| Gate              | Criteria                                          |
|-------------------|---------------------------------------------------|
| Build             | `npm run build` succeeds with zero errors         |
| Lint              | No ESLint or TypeScript errors                    |
| SEO               | Lighthouse SEO ≥ 95                               |
| Performance       | Lighthouse Performance ≥ 90                       |
| Accessibility     | Lighthouse Accessibility ≥ 90                     |
| Security Headers  | A or A+ on securityheaders.com                    |
| Responsiveness    | No horizontal overflow on 320px–2560px viewports  |
| Documentation     | Phase docs created in feature folder              |

## Governance

- This constitution supersedes all other practices, defaults, and
  conflicting instructions throughout the project lifecycle
- Amendments to this constitution require: documented rationale,
  user approval, and version increment following semantic versioning
- Compliance with all 8 principles MUST be verified at the start of
  every new phase and after every phase completion
- The constitution MUST be the first file read when starting any new
  development session on this project
- Any complexity or deviation from these principles MUST be justified
  in a Complexity Tracking table within the relevant plan document

**Version**: 1.0.1 | **Ratified**: 2026-02-28 | **Last Amended**: 2026-02-28
