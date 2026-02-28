# Quickstart: PER Premium Solar Landing Page

**Branch**: `001-per-solar-landing` | **Date**: 2026-02-28

## Prerequisites

- Node.js 20+ installed
- npm 10+ installed
- Git configured

## Setup

```bash
# Clone and checkout the feature branch
git clone <repo-url>
cd Per_Website
git checkout 001-per-solar-landing

# Install dependencies
npm install

# Run development server
npm run dev
```

The site will be available at `http://localhost:3000`.

## Build & Preview

```bash
# Production build
npm run build

# Preview production build locally
npm run start
```

## Deploy to Vercel

```bash
# Install Vercel CLI (if not installed)
npm i -g vercel

# Deploy
vercel
```

Or connect the Git repository to Vercel for automatic deployments.

## Project Commands

| Command           | Description                          |
|-------------------|--------------------------------------|
| `npm run dev`     | Start development server (port 3000) |
| `npm run build`   | Create production build              |
| `npm run start`   | Serve production build locally       |
| `npm run lint`    | Run ESLint checks                    |

## Verification Checklist

After each phase, verify:

1. **Build**: `npm run build` — must succeed with zero errors
2. **Lint**: `npm run lint` — must pass with zero errors
3. **Dev server**: `npm run dev` — page renders at localhost:3000
4. **Responsive**: Check 320px, 768px, 1024px, 1440px viewports
5. **Lighthouse**: Run audit in Chrome DevTools → Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 90

## Key Files

| File                        | Purpose                            |
|-----------------------------|------------------------------------|
| `src/app/layout.tsx`        | Root layout, fonts, global metadata |
| `src/app/page.tsx`          | Landing page entry point           |
| `src/lib/constants.ts`      | All content data                   |
| `src/lib/structured-data.ts`| JSON-LD schema generators          |
| `next.config.ts`            | Security headers, image config     |
| `src/app/globals.css`         | Tailwind v4 design system (@theme)  |

## Constitution Reference

All development MUST comply with `.specify/memory/constitution.md`.
Re-read the constitution before starting any new phase.
