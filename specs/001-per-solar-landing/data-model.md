# Data Model: PER Premium Solar Landing Page

**Branch**: `001-per-solar-landing` | **Date**: 2026-02-28
**Phase**: 1 — Design & Contracts

## Overview

This is a static landing page with no persistent storage. All data is
defined as TypeScript constants at build time. This document defines
the entity shapes and their relationships for type safety and
maintainability.

## Entities

### Service

Represents one of PER's 8 engineering service offerings.

| Field       | Type     | Required | Description                          |
|-------------|----------|----------|--------------------------------------|
| id          | string   | Yes      | Unique identifier (kebab-case)       |
| title       | string   | Yes      | Display name of the service          |
| description | string   | Yes      | Brief description (1–2 sentences)    |
| icon        | string   | Yes      | Icon identifier or SVG component ref |
| href        | string   | No       | Link to service detail (future)      |

**Instances** (8 total):
1. `solar-energy` — Solar Energy Solutions
2. `wind-energy` — Wind Energy Solutions
3. `hvac` — Heating, Ventilation, and Air Conditioning
4. `fire-protection` — Fire Detection, Alarm & Protection Systems
5. `elevators` — Elevators, Escalators & Moving Walkways
6. `bms` — Building Management Systems
7. `plumbing` — Plumbing, Water Supply & Drainage
8. `lightning-protection` — Lightning Protection Systems

---

### Industry

Represents one of PER's 4 target market sectors.

| Field       | Type     | Required | Description                        |
|-------------|----------|----------|------------------------------------|
| id          | string   | Yes      | Unique identifier (kebab-case)     |
| title       | string   | Yes      | Industry sector name               |
| description | string   | Yes      | Key sub-sectors or examples        |

**Instances** (4 total):
1. `civic-commercial` — Offices, retail, residential, cultural centers
2. `power-renewable` — Generation, transmission, distribution
3. `heavy-industry` — Food processing, pharmaceuticals, material handling
4. `telecommunications` — Data centers, infrastructure cabling

---

### ValuePillar

Represents one of PER's 4 corporate philosophy pillars.

| Field       | Type     | Required | Description                        |
|-------------|----------|----------|------------------------------------|
| id          | string   | Yes      | Unique identifier (kebab-case)     |
| title       | string   | Yes      | Pillar name                        |
| description | string   | Yes      | What this value means in practice  |
| icon        | string   | Yes      | Icon identifier or SVG component   |

**Instances** (4 total):
1. `integrity` — Honest, ethical, transparent services
2. `expertise` — Global standards, innovative solutions
3. `client-centric` — Long-term relationships
4. `sustainability` — Eco-friendly practices

---

### ContactChannel

Represents a method for reaching PER.

| Field  | Type     | Required | Description                      |
|--------|----------|----------|----------------------------------|
| type   | string   | Yes      | Channel type (email/phone/address/social) |
| label  | string   | Yes      | Display label                    |
| value  | string   | Yes      | Display value                    |
| href   | string   | Yes      | Clickable link (mailto/tel/url)  |
| icon   | string   | No       | Icon identifier                  |

**Instances**:
- Email: info@per.com.pk → `mailto:info@per.com.pk`
- Phone: 03000320737 → `tel:+923000320737`
- Address: 409-E Jubilee Town, Lahore, Pakistan
- Instagram: `https://www.instagram.com/photonengineeringrealm`
- LinkedIn: `https://www.linkedin.com/company/photon-engineering-realm/`
- Facebook: `https://www.facebook.com/photonengineering/`

---

### SocialLink

Represents a social media profile.

| Field    | Type   | Required | Description           |
|----------|--------|----------|-----------------------|
| platform | string | Yes      | Platform name         |
| url      | string | Yes      | Profile URL           |
| icon     | string | Yes      | Platform icon ref     |
| label    | string | Yes      | Accessible label      |

---

### NavItem

Represents a navigation menu item.

| Field  | Type   | Required | Description               |
|--------|--------|----------|---------------------------|
| label  | string | Yes      | Display text              |
| href   | string | Yes      | Anchor link (#section-id) |

**Instances**:
- Home → `#hero`
- Services → `#services`
- Why Us → `#why-choose-us`
- Industries → `#industries`
- Contact → `#contact`

---

### SEOMetadata

Represents the page's search engine identity.

| Field            | Type     | Required | Description                     |
|------------------|----------|----------|---------------------------------|
| title            | string   | Yes      | Page title tag                  |
| description      | string   | Yes      | Meta description (< 160 chars)  |
| canonicalUrl     | string   | Yes      | Canonical URL                   |
| ogImage          | string   | Yes      | Open Graph preview image path   |
| structuredData   | object[] | Yes      | JSON-LD schema objects          |

## Relationships

```text
Page (1)
├── has many → Service (8)
├── has many → Industry (4)
├── has many → ValuePillar (4)
├── has many → ContactChannel (6)
├── has many → SocialLink (3)
├── has many → NavItem (5)
└── has one  → SEOMetadata (1)
```

## Validation Rules

- All `id` fields MUST be unique within their entity type
- All `href` social links MUST start with `https://`
- Email MUST match `mailto:` prefix
- Phone MUST use international format with `tel:+92` prefix
- Meta description MUST be under 160 characters
- Title tag MUST be under 70 characters
- All string fields MUST be non-empty
