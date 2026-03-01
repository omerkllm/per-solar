# Quickstart: QA & SEO Audit Phase

**Feature Branch**: `002-ui-style-refresh`

Follow this quickstart guide to execute the planned SEO and Bug Testing audits after reading `plan.md` and `research.md`.

## Execution Steps

1.  **Frontend Layout Audit**
    - Examine all viewport breakpoints (320px up to 1440px)
    - Fix any flexbox overflow, horizontal scrolling, or overlapping sections.
2.  **SEO & Metadata Injection**
    - Validate `app/layout.tsx` for proper title, description, openGraph tags, and HTML attributes.
    - Inspect DOM to verify exactly **one** `<h1>` tag exists on the homepage.
3.  **Code Health Check**
    - Run `npm run lint` and verify zero errors remaining (e.g. no `<img>` warnings)
    - Remove components that are no longer actively rendered (e.g., `Contact.tsx`) from the source code.
4.  **Constitution Sign-off**
    - Match final Lighthouse scores (SEO > 95, Performance > 90) against Constitution Principle I.
    
Proceed to generate `tasks.md` utilizing this plan via the `@[/speckit.tasks]` workflow.
