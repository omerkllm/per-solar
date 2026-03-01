---
description: "Task list for UI Style Refresh, SEO Audit, and Quality Assurance"
---

# Tasks: UI Style Refresh & SEO Audit

**Input**: Design documents from `/specs/002-ui-style-refresh/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/seo-schema.md, quickstart.md

**Organization**: Tasks are grouped by user story and execution phases as outlined in the QA Strategy.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare the testing tooling and finalize outstanding code cleanup.

- [x] T001 Remove deprecated `Contact.tsx` component from `src/components/sections/Contact.tsx` to reduce bundle size and dead code.
- [x] T002 Audit `src/lib/constants.ts` to ensure unused schemas are removed.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core SEO and global configurations that block individual component QA.

- [x] T003 Inject Global Metadata object into `src/app/layout.tsx` mapping to `data-model.md` properties.
- [x] T004 Run full DOM inspection to verify semantic HTML and ensure exactly **one** `<h1>` tag is active in `src/app/page.tsx` (Constitution Principle I).

---

## Phase 3: User Story 1 - Apply Global Design Tokens (Priority: P1)

**Goal**: Verify all token implementations (colors, fonts, borders) behave properly globally.

**Independent Test**: Lighthouse SEO/Perf check passes > 90 across all global tokens without structural breaks.

### Implementation for User Story 1

- [x] T005 [P] [US1] Code audit `src/app/globals.css` ensuring minimal pixel values and strict usage of Tailwind variables.
- [x] T006 [P] [US1] Run manual visual QA across the full height of the active app to verify token cohesion.

---

## Phase 4: User Story 2 - Section-by-Section UI Refresh (Priority: P2)

**Goal**: Test responsive layouts, overflow, and interactive bugs section by section.

**Independent Test**: Resize standard viewports (320px - 1440px) ensuring no horizontal scrolling or overlapping flex-items occur.

### Implementation for User Story 2

- [x] T007 [P] [US2] Audit Navbar responsiveness and mobile menu toggle (`src/components/layout/Navbar.tsx`).
- [x] T008 [P] [US2] Test `Hero.tsx` layout scaling across extremely narrow viewports preventing overflow (`src/components/sections/Hero.tsx`).
- [x] T009 [P] [US2] Test `Services.tsx` scrolling grid for mobile edge-case breaks.
- [x] T010 [P] [US2] Test `WhyUs.tsx` and `Stats.tsx` layout wrapping at intermediate breakpoint (`md`).
- [x] T011 [P] [US2] Test `Industries.tsx` image swaps and tab changing rendering logic.
- [x] T012 [P] [US2] Test `About.tsx` and `Footer.tsx` strict padding constraints.
- [x] T013 [US2] Confirm all anchor links mapped in the `Navbar` properly auto-scroll to correct section IDs.

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T014 Run final strict `npm run lint` and verify zero errors across the project.
- [x] T015 Run final `npm run build` to verify the static payload compiles without Next.js errors.
- [x] T016 Execute final Lighthouse SEO and Performance Scan to validate Constitution requirements.
