# Feature Specification: PER Premium Solar Landing Page

**Feature Branch**: `001-per-solar-landing`  
**Created**: 2026-02-28  
**Updated**: 2026-02-28  
**Status**: Draft  
**Input**: User description: "Create a premium polished landing page for Photon Engineering Realm (PER) – a multi-discipline engineering company headquartered in Lahore, Pakistan. The landing page must present PER's brand identity, full service catalog, corporate values, target industries, and contact information in a visually stunning, modern single-page layout."

## Core Priorities

The following three priorities govern every design and implementation decision for this project, ranked by importance:

1. **Fully SEO Optimized** — The site must be built from the ground up for search engine discoverability. Every element — from page structure and metadata to content hierarchy and asset delivery — must follow current SEO best practices. The goal is to rank at the top of search results for relevant engineering/solar keywords in Pakistan over time.
2. **Fully Secure and Fast** — The site must load near-instantly and be hardened against common web threats. Hosting on Vercel, the page must leverage edge delivery, optimized asset pipelines, and security headers to achieve top-tier performance and safety scores.
3. **Premium Minimal Modern UI** — The interface must feel polished, premium, and minimal — not cluttered or over-designed. Clean layouts, purposeful whitespace, refined typography, and tasteful micro-animations. Every visual choice must reinforce professionalism and engineering excellence.

## Assumptions

- This is a **single landing page** (one-page scrollable website), not a multi-page site
- The design must feel **premium, minimal, and modern** — clean layouts, purposeful whitespace, refined typography, subtle micro-animations
- All content is sourced from the existing www.per.com.pk website and the user-provided structured data
- Contact form submissions will use a **mailto link** or a simple front-end form (no backend required for MVP)
- Social media links (Instagram, LinkedIn, Facebook) open in new tabs
- The page must be **fully responsive** (mobile, tablet, desktop)
- Images will be optimized with modern formats (WebP/AVIF with fallbacks) for performance and SEO
- The "Join Us" career link will point to a placeholder or anchor — no separate career page in this scope
- The site will be **hosted on Vercel** — leveraging edge CDN, automatic HTTPS, and serverless functions if needed
- SEO strategy focuses on **local SEO (Lahore/Pakistan)** and **industry keywords** (solar panels, HVAC, engineering services Pakistan)

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 – First Impression & Brand Discovery (Priority: P1)

A potential client or industry partner visits the PER landing page for the first time. They are immediately greeted by a premium, visually striking hero section that communicates PER's brand identity — the company name "Photon Engineering Realm", tagline "Realm Beyond Possible", and core value proposition: "Your Experts In Solar Panels, HVAC Systems, Fire Safety, And Elevators." The visitor quickly understands what PER does and feels confident in the company's professionalism.

**Why this priority**: First impressions determine whether visitors stay or leave. The hero section is the single most important element for engagement and trust-building.

**Independent Test**: Can be fully tested by loading the page and verifying the hero section displays correctly with brand name, tagline, value proposition, and a compelling CTA button — delivers immediate brand recognition.

**Acceptance Scenarios**:

1. **Given** the visitor loads the landing page, **When** the page finishes loading, **Then** the hero section displays full-screen with the company name, tagline, value proposition text, and a primary CTA button (e.g. "Get a Free Consultation")
2. **Given** the visitor is on mobile, **When** they load the page, **Then** the hero section adapts responsively with readable text and properly sized CTA
3. **Given** the visitor scrolls down from the hero, **When** the next section enters the viewport, **Then** a smooth scroll transition with subtle entrance animations occurs

---

### User Story 2 – Exploring Services (Priority: P1)

A visitor wants to understand the full range of engineering services PER offers. They scroll to the Services section and see all 8 service categories presented as visually distinct cards or tiles. Each service has a title, brief description, and a representative icon or image. The visitor can quickly scan and identify the service relevant to their needs.

**Why this priority**: The services section is the core business offering and the primary reason prospects visit the site. It directly drives lead generation.

**Independent Test**: Can be tested by scrolling to the services section and verifying all 8 services are displayed with correct titles, descriptions, and visual elements.

**Acceptance Scenarios**:

1. **Given** the visitor scrolls to the Services section, **When** the section becomes visible, **Then** all 8 services are displayed: Solar Energy Solutions, Wind Energy Solutions, HVAC, Fire Detection/Alarm/Protection, Elevators/Escalators/Moving Walkways, BMS, Plumbing, Lightning Protection Systems
2. **Given** the visitor views services on a desktop, **When** they hover over a service card, **Then** a subtle hover animation or effect indicates interactivity
3. **Given** the visitor views services on mobile, **When** they scroll through the section, **Then** the service cards stack vertically and remain readable

---

### User Story 3 – Understanding Company Values & Trust Building (Priority: P2)

A visitor evaluating PER as a potential partner wants to understand the company's values and approach. They find the "Why Choose Us" section which clearly presents PER's four pillars: Integrity, Expertise, Client-Centric Approach, and Sustainability. This builds trust and differentiates PER from competitors.

**Why this priority**: Trust signals are critical for B2B decision-making but secondary to understanding the service offering.

**Independent Test**: Can be tested by scrolling to the "Why Choose Us" section and verifying all four values display with appropriate icons and descriptions.

**Acceptance Scenarios**:

1. **Given** the visitor scrolls past Services, **When** the "Why Choose Us" section enters the viewport, **Then** four value pillars are displayed with icons, titles, and brief descriptions
2. **Given** the visitor reads the values, **When** they review each pillar, **Then** the content matches: Integrity (honest, ethical, transparent), Expertise (global standards, innovative), Client-Centric (long-term relationships), Sustainability (eco-friendly practices)

---

### User Story 4 – Viewing Target Industries (Priority: P2)

A visitor from a specific industry (e.g., telecommunications, heavy industry) wants to confirm PER serves their sector. The Industries section displays the four target sectors with relevant descriptions, helping the visitor self-qualify as a potential client.

**Why this priority**: Industry targeting helps visitors self-identify and increases conversion relevance, but is supplementary to core services information.

**Independent Test**: Can be tested by scrolling to the Industries section and verifying all four industry categories display correctly.

**Acceptance Scenarios**:

1. **Given** the visitor scrolls to the Industries section, **When** the section becomes visible, **Then** four industries display: Civic & Commercial, Power & Renewable Energy, Heavy Industry, Telecommunications
2. **Given** a visitor from the Telecommunications sector, **When** they read the industry description, **Then** they see relevant details: "Data centers and infrastructure cabling"

---

### User Story 5 – Contacting PER / Lead Conversion (Priority: P1)

A visitor decides they want to engage with PER. They find a clear Call-to-Action (CTA) section and/or contact area with multiple methods to reach PER: email (info@per.com.pk), phone (03000320737), and physical address (409-E Jubilee Town, Lahore, Pakistan). Social media links are also accessible.

**Why this priority**: The entire purpose of the landing page is lead generation. Making contact information prominent and accessible is critical for conversion.

**Independent Test**: Can be tested by locating the CTA/contact section and verifying all contact methods are present and functional (email link opens mail client, phone link initiates call on mobile, social links open correct profiles).

**Acceptance Scenarios**:

1. **Given** a visitor is ready to contact PER, **When** they reach the CTA/footer section, **Then** they see email, phone number, and physical address clearly displayed
2. **Given** the visitor clicks the email link, **When** the link activates, **Then** their default email client opens with info@per.com.pk pre-filled
3. **Given** the visitor clicks a social media icon, **When** the icon is clicked, **Then** a new tab opens to the correct social profile (Instagram, LinkedIn, or Facebook)
4. **Given** a mobile visitor taps the phone number, **When** the tap registers, **Then** the device initiates a phone call to 03000320737

---

### User Story 6 – Smooth Navigation Experience (Priority: P2)

A visitor uses the sticky navigation bar to jump between sections without manually scrolling the entire page. The navigation provides clear links to key sections (Home/Hero, Services, About/Why Choose Us, Contact) and remains visible at all times.

**Why this priority**: Smooth navigation improves usability and helps visitors find information quickly, but is secondary to the content itself.

**Independent Test**: Can be tested by clicking each navigation link and verifying smooth scroll to the correct section.

**Acceptance Scenarios**:

1. **Given** the visitor is anywhere on the page, **When** they look at the top of the viewport, **Then** a sticky/fixed navigation bar is visible with the PER logo and section links
2. **Given** the visitor clicks "Services" in the nav, **When** the click registers, **Then** the page smoothly scrolls to the Services section
3. **Given** the visitor is on mobile, **When** they tap the hamburger menu icon, **Then** a mobile-optimized navigation menu appears

---

### User Story 7 – Search Engine Discovery (Priority: P1)

A potential client in Pakistan searches for terms like "solar panel installation Lahore", "engineering services Pakistan", or "HVAC solutions Pakistan" on Google. The PER landing page appears in search results with a compelling title, meta description, and structured data that accurately represents the company's offerings. The search snippet includes the company name, key services, and location.

**Why this priority**: Organic search is the primary long-term traffic source. Without SEO optimization, the page will not reach potential clients regardless of design quality. This is the #1 stated priority.

**Independent Test**: Can be tested by validating structured data with Google's Rich Results Test, checking meta tags, verifying the page is indexable, and confirming proper heading hierarchy and semantic structure.

**Acceptance Scenarios**:

1. **Given** the page is deployed, **When** a search engine crawls it, **Then** it finds a unique, keyword-rich title tag, a compelling meta description under 160 characters, and proper canonical URL
2. **Given** the page content is analyzed, **When** the heading structure is reviewed, **Then** there is exactly one H1 containing the company name and primary keyword, followed by a logical H2/H3 hierarchy
3. **Given** the page source is inspected, **When** structured data is validated, **Then** valid JSON-LD schema markup exists for Organization, LocalBusiness, and Service types
4. **Given** images are loaded, **When** their attributes are inspected, **Then** every image has descriptive alt text containing relevant keywords
5. **Given** the page is analyzed for local SEO, **When** NAP (Name, Address, Phone) consistency is checked, **Then** the business name, address (409-E Jubilee Town, Lahore), and phone (03000320737) appear consistently throughout the page

---

### User Story 8 – Fast & Secure Page Experience (Priority: P1)

A visitor on either a fast desktop connection or a slower mobile network expects the page to load quickly and feel secure. The page renders meaningful content within the first second, images load progressively, and the browser shows a secure HTTPS connection. No layout shifts occur as assets load. The visitor feels confident their data is safe.

**Why this priority**: Page speed directly impacts both SEO ranking and user experience. Google uses Core Web Vitals as ranking signals. Security builds visitor trust and protects against threats. This is the #2 stated priority.

**Independent Test**: Can be tested by running Lighthouse performance audit, checking security headers via securityheaders.com, and measuring Core Web Vitals in Chrome DevTools.

**Acceptance Scenarios**:

1. **Given** the page is loaded on a 4G mobile connection, **When** performance is measured, **Then** the Largest Contentful Paint (LCP) occurs within 2.5 seconds
2. **Given** assets load on the page, **When** layout stability is measured, **Then** the Cumulative Layout Shift (CLS) score is below 0.1
3. **Given** a user interacts with the page, **When** input responsiveness is measured, **Then** Interaction to Next Paint (INP) is under 200ms
4. **Given** the page is accessed via a browser, **When** the connection is inspected, **Then** it uses HTTPS with a valid certificate (provided by Vercel)
5. **Given** the response headers are inspected, **When** security headers are reviewed, **Then** Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, and Referrer-Policy headers are present

---

### User Story 9 – Premium Minimal UI Experience (Priority: P1)

A visitor encounters a clean, uncluttered interface that feels luxurious and modern. The design uses generous whitespace, refined typography, a restrained color palette, and subtle animations that enhance rather than distract. Every element serves a purpose — there is no visual noise. The overall impression is one of engineering precision and premium quality.

**Why this priority**: The UI must differentiate PER from competitors with generic or templated websites. A truly premium, minimal design signals quality and inspires confidence in PER's engineering capabilities. This is the #3 stated priority.

**Independent Test**: Can be tested by reviewing the page against a design quality rubric: typography consistency, whitespace ratios, color harmony, animation subtlety, and overall visual balance.

**Acceptance Scenarios**:

1. **Given** the visitor views the page on any device, **When** they assess the overall design, **Then** the layout uses consistent spacing, clear visual hierarchy, and no more than 3-4 complementary colors
2. **Given** the visitor scrolls through the page, **When** they observe animations, **Then** all animations are subtle (fade, slide, or scale — never bouncing or flashy) and enhance content comprehension
3. **Given** the visitor reads any text on the page, **When** they assess readability, **Then** all text uses a modern sans-serif font family with a clear size hierarchy (headings, subheadings, body) and comfortable line height
4. **Given** the page is compared to competitor engineering websites, **When** stakeholders evaluate the design, **Then** it is rated as noticeably more premium and refined

---

### Edge Cases

- What happens when the page is viewed on extremely small screens (< 320px)? Content should still be readable with no horizontal overflow
- How does the page behave on very slow connections? Content should be progressively rendered with optimized critical path; hero text appears before images
- What happens when JavaScript is disabled? Core content (text, images, links) and all SEO-critical elements should still be accessible
- How does the page appear in print? Contact information should be prominent and layouts should be simplified
- What happens if a search engine crawler cannot execute JavaScript? All content and structured data must be available in the initial HTML response
- How does the page handle attempts to embed it in an iframe? It must refuse embedding via security headers to prevent clickjacking

---

## Requirements *(mandatory)*

### Functional Requirements

**Content & Layout**
- **FR-001**: Page MUST display a full-screen hero section with company name ("Photon Engineering Realm"), tagline ("Realm Beyond Possible"), value proposition, and a primary CTA button
- **FR-002**: Page MUST display all 8 services with titles, brief descriptions, and visual indicators (icons or images): Solar Energy, Wind Energy, HVAC, Fire Detection/Protection, Elevators/Escalators, BMS, Plumbing, Lightning Protection
- **FR-003**: Page MUST display the "Why Choose Us" section with four value pillars: Integrity, Expertise, Client-Centric Approach, Sustainability
- **FR-004**: Page MUST display the "Industries We Serve" section with four target industries: Civic & Commercial, Power & Renewable Energy, Heavy Industry, Telecommunications
- **FR-005**: Page MUST display a CTA/contact section with: email (info@per.com.pk), phone (03000320737), and address (409-E Jubilee Town, Lahore, Pakistan)
- **FR-006**: Page MUST include functional social media links for Instagram, LinkedIn, and Facebook (external link behavior governed by FR-029)
- **FR-007**: Page MUST include a sticky navigation bar with the PER logo/brand name and smooth-scroll anchor links to key sections
- **FR-008**: Page MUST be fully responsive across mobile (320px+), tablet (768px+), and desktop (1024px+) breakpoints

> **Design Note (D2 clarification)**: FR-005 (Contact section) provides the full CTA experience with all contact methods. FR-011 (Footer) provides a brief contact summary and navigation links. Both intentionally display contact info to maximize conversion touchpoints — the Footer is a quick-reference, the Contact section is the primary conversion target.
- **FR-009**: Page MUST include a company introduction paragraph: "Where innovation and expertise come together to redefine engineering excellence..."
- **FR-010**: Page MUST include subtle scroll-triggered entrance animations for sections and cards
- **FR-011**: Footer MUST include quick links (Home, Services, Contact, Join Us), services directory, and social media icons

**SEO Requirements**
- **FR-012**: Page MUST have a unique, keyword-rich `<title>` tag targeting primary keywords (e.g., "Solar Panel Installation & Engineering Services in Lahore | PER")
- **FR-013**: Page MUST have a compelling `<meta description>` under 160 characters that includes the company name, location, and primary services
- **FR-014**: Page MUST use a single `<h1>` tag containing the company name and primary keyword, with a logical H2→H3 heading hierarchy throughout
- **FR-015**: Page MUST include structured data (JSON-LD) for Organization, LocalBusiness (with NAP: name, address, phone), and Service schema types
- **FR-016**: Page MUST include a canonical URL tag pointing to the primary domain
- **FR-017**: All images MUST have descriptive, keyword-relevant `alt` attributes
- **FR-018**: Page MUST include an Open Graph (og:title, og:description, og:image, og:url, og:type) and Twitter Card meta tags for social sharing
- **FR-019**: Page MUST include a `robots.txt` and XML `sitemap.xml` file for crawler discoverability
- **FR-020**: Page MUST use semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) for crawler-friendly structure
- **FR-021**: All internal anchor links MUST use descriptive, keyword-relevant text (no "click here" links)
- ~~**FR-022**: REMOVED — hreflang tag is not applicable for this English-only single-page site. Re-evaluate when Urdu content is added.~~
- **FR-023**: Page URL structure MUST be clean (no query parameters for the landing page)

**Security & Performance Requirements**
- **FR-024**: Page MUST be served over HTTPS with a valid TLS certificate (automatic via Vercel)
- **FR-025**: Page MUST include security response headers: Content-Security-Policy, X-Content-Type-Options (nosniff), X-Frame-Options (DENY or SAMEORIGIN), Referrer-Policy (strict-origin-when-cross-origin), and Permissions-Policy
- **FR-026**: All images MUST be served in modern optimized formats (WebP/AVIF) with appropriate fallbacks and lazy-loading for below-the-fold images
- **FR-027**: Page MUST minimize render-blocking resources — critical CSS inlined, non-critical CSS and JS deferred
- **FR-028**: Page MUST achieve a Cumulative Layout Shift (CLS) below 0.1 by specifying explicit dimensions for all media
- **FR-029**: All external links MUST include `rel="noopener noreferrer"` for security
- **FR-030**: Page MUST implement resource preloading for critical fonts and hero images
- **FR-031**: Page MUST NOT include any inline event handlers or unsafe-inline scripts where possible

**UI & Design Requirements**
- **FR-032**: Page MUST follow a premium minimal aesthetic — clean layouts, generous whitespace, no visual clutter
- **FR-033**: Page MUST use a modern sans-serif typeface (e.g., Inter, Outfit, or similar premium font) with a clear typographic hierarchy
- **FR-034**: Page MUST use a restrained, harmonious color palette with no more than 3-4 base colors plus functional accents
- **FR-035**: All animations MUST be subtle and purposeful (fade, slide, scale) — no bouncing, flashing, or distracting effects
- **FR-036**: Interactive elements MUST have clear hover/focus/active states with smooth transitions
- **FR-037**: The design MUST use consistent spacing units and visual rhythm throughout all sections

### Key Entities

- **Service**: Title, description, icon/image — represents one of PER's 8 engineering service offerings
- **Industry**: Title, description — represents one of PER's 4 target market sectors
- **Value Pillar**: Title, icon, description — represents one of PER's 4 corporate philosophy points
- **Contact Channel**: Type (email, phone, address, social), value, link — represents a way to reach PER
- **SEO Metadata**: Title, description, canonical URL, structured data, Open Graph tags — represents the page's search engine identity

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

**Performance & Speed**
- **SC-001**: Page achieves a Lighthouse Performance score of 90+ on both mobile and desktop
- **SC-002**: Largest Contentful Paint (LCP) is under 2.5 seconds on a 4G mobile connection
- **SC-003**: Cumulative Layout Shift (CLS) is below 0.1 across all viewports
- **SC-004**: Interaction to Next Paint (INP) is under 200ms
- **SC-005**: Total page weight (all assets) is under 1.5MB on initial load

**SEO**
- **SC-006**: Page achieves a Lighthouse SEO score of 95+
- **SC-007**: Google's Rich Results Test validates all structured data (Organization, LocalBusiness, Service) without errors
- **SC-008**: Page passes Google's Mobile-Friendly Test without issues
- **SC-009**: All images have descriptive alt text and all headings follow a logical H1→H2→H3 hierarchy with zero violations
- **SC-010**: Page has valid Open Graph rendering when shared on LinkedIn, Facebook, and Twitter (correct title, description, and preview image)

**Security**
- **SC-011**: Page scores A or A+ on securityheaders.com
- **SC-012**: All connections use HTTPS with no mixed-content warnings
- **SC-013**: No known vulnerabilities flagged by browser developer tools or automated security scanners

**Accessibility & Responsiveness**
- **SC-014**: Page achieves a Lighthouse Accessibility score of 90+
- **SC-015**: All interactive elements (CTA buttons, nav links, social icons, contact links) are clickable/tappable and perform their intended action on first attempt
- **SC-016**: Page renders correctly without horizontal scrollbar on all standard viewport sizes (320px to 2560px)
- **SC-017**: 100% of visitors can locate contact information (email, phone, address) within 10 seconds of intentional search

**Design Quality**
- **SC-018**: The design is rated as "premium", "minimal", and "professional" by stakeholders — no generic colors, default fonts, or cluttered layouts
- **SC-019**: All scroll animations and transitions are smooth (60fps) with no jank or layout shifts
- **SC-020**: Typography, spacing, and color usage is consistent across all sections with zero visual inconsistencies
