# Implementation Tasks: UI Style Refresh

**Branch**: `002-ui-style-refresh` | **Date**: 2026-02-28
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Context & Strategy

This implementation is a visual-only update. The core structure will remain unchanged, with only pure CSS variables and Tailwind classes adjusting.
The strategy is Section-by-Section iterative updates, beginning with global design tokens and validating one component block at a time against provided screenshots.

## Phase 1: Setup & Global Tokens (User Story 1 - P1)

**Goal**: Establish the base design tokens (colors, typography nuances, border radii, shadows) across the entire website inherited by all components.
**Independent Test**: Root CSS variables and Tailwind configuration updated without breaking any DOM. Verification via browser dev tools.

- [ ] T001 [US1] Apply base root variables for colors, typography, and spacing in `src/app/globals.css`
- [ ] T002 [US1] Update global design tokens and theme extensions in `tailwind.config.ts`
- [ ] T003 [US1] Run a smoke test to ensure global UI tokens have populated successfully across the entire site without breaking layout.

## Phase 2: Section-by-Section Refresh (User Story 2 - P2)

**Goal**: Seamlessly update each structural section to reflect the new UI style.
**Independent Test**: Visually inspect each section independently to ensure updated spacing, background colors, card borders, and responsive design match the screenshot provided for that section.

- [ ] T004 [US2] Update stylistic logic (gradients, typography classes, spacing) for the `src/components/layout/Navbar.tsx` component
- [ ] T005 [US2] Apply visual styling to the Hero component matching the new aesthetic (e.g., text-shadow, tracking, image overlays) inside `src/app/page.tsx`
- [ ] T006 [P] [US2] Update padding, border radii, background colors, and typography within `src/components/sections/Services.tsx`
- [ ] T007 [P] [US2] Standardize hover animations, borders, and shadows on the `src/components/ui/ServiceCard.tsx` 
- [ ] T008 [P] [US2] Refine the 2-column layout spacing, visual pillars, and backgrounds found in `src/components/sections/WhyUs.tsx`
- [ ] T009 [P] [US2] Align the aesthetic of industry grids and hover states within `src/components/sections/Industries.tsx`
- [ ] T010 [P] [US2] Update component padding and text styling for `src/components/sections/About.tsx`
- [ ] T011 [P] [US2] Refine input/form/text styles within `src/components/sections/Contact.tsx`
- [ ] T012 [P] [US2] Update link color hierarchies and spacing in `src/components/layout/Footer.tsx`

## Phase 3: Final Polish & Cross-Cutting Concerns

**Goal**: Ensure responsive layout fidelity, accessibility contrasts, and final aesthetic presentation across the whole page.

- [ ] T013 Verify cross-device responsive design across 320px to 2560px viewports; verify no horizontal overflows explicitly.
- [ ] T014 Run final Lighthouse accessibility and performance audit to verify no visually obscure contrast ratios or layout shifts were introduced.
- [ ] T015 Generate `phase-completion` documents confirming final execution.

---

## Dependencies & Execution Order

1. **Global Constants**: `T001` - `T003` must be completed before any component work to establish the baseline aesthetic.
2. **Structural Execution**: Tasks `T006` through `T012` are marked `[P]` (Parallelizable) and can be executed simultaneously or sequentially depending on screenshot availability, provided the global tokens (`T001-T003`) are in place and the structural layout isn't mutated.
3. **Verification**: `T013` and `T014` are final blocking gates for the overall branch closure.

## Parallel Execution Examples

- **Phase 1**: Sequential (CSS tokens are synchronous).
- **Phase 2**: You can restyle `Services.tsx` (`T006`) at the exact same time as `WhyUs.tsx` (`T008`), assuming neither touches the React DOM state variables, and only mutates Tailwind classes (`className="..."`).
