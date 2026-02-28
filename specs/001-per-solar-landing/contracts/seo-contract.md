# SEO & Metadata Contract: PER Landing Page

**Branch**: `001-per-solar-landing` | **Date**: 2026-02-28
**Phase**: 1 — Design & Contracts

## Overview

This contract defines the exact SEO metadata, structured data, and
social sharing tags that MUST be present on the PER landing page.
These are the page's "external interfaces" — how search engines and
social platforms interpret the page.

## 1. HTML Meta Tags

### Title Tag

```
Solar Panel Installation & Engineering Services in Lahore | PER
```

- MUST be under 70 characters (currently 60)
- MUST contain primary keyword + location + brand name

### Meta Description

```
Photon Engineering Realm (PER) delivers expert solar panel installation,
HVAC, fire safety, and elevator solutions in Lahore, Pakistan. Get a
free consultation today.
```

- MUST be under 160 characters (currently 155)
- MUST contain: brand name, key services, location, CTA

### Canonical URL

```
https://www.per.com.pk
```

### Robots

```
index, follow
```

## 2. Open Graph Tags

| Property     | Value                                                               |
|-------------|---------------------------------------------------------------------|
| og:type     | website                                                             |
| og:title    | Solar Panel Installation & Engineering Services in Lahore \| PER    |
| og:description | Expert solar, HVAC, fire safety & elevator solutions in Lahore. Get a free consultation. |
| og:url      | https://www.per.com.pk                                              |
| og:image    | https://www.per.com.pk/og-image.jpg                                 |
| og:site_name | Photon Engineering Realm                                           |
| og:locale   | en_PK                                                               |

## 3. Twitter Card Tags

| Property           | Value                                                           |
|--------------------|-----------------------------------------------------------------|
| twitter:card       | summary_large_image                                             |
| twitter:title      | Solar Panel Installation & Engineering Services in Lahore \| PER |
| twitter:description | Expert solar, HVAC, fire safety & elevator solutions in Lahore  |
| twitter:image      | https://www.per.com.pk/og-image.jpg                             |

## 4. JSON-LD Structured Data

### Organization Schema

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Photon Engineering Realm",
  "alternateName": "PER",
  "url": "https://www.per.com.pk",
  "logo": "https://www.per.com.pk/logo.png",
  "sameAs": [
    "https://www.instagram.com/photonengineeringrealm",
    "https://www.linkedin.com/company/photon-engineering-realm/",
    "https://www.facebook.com/photonengineering/"
  ]
}
```

### LocalBusiness Schema

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Photon Engineering Realm",
  "alternateName": "PER",
  "description": "Expert engineering services including solar panel installation, HVAC, fire safety, elevators, and building management systems in Lahore, Pakistan.",
  "url": "https://www.per.com.pk",
  "telephone": "+923000320737",
  "email": "info@per.com.pk",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "409-E Jubilee Town",
    "addressLocality": "Lahore",
    "addressCountry": "PK"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "31.5204",
    "longitude": "74.3587"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "09:00",
    "closes": "18:00"
  }
}
```

### Service Schema (repeated for each service)

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Solar Panel Installation",
  "provider": {
    "@type": "Organization",
    "name": "Photon Engineering Realm"
  },
  "areaServed": {
    "@type": "City",
    "name": "Lahore"
  },
  "description": "Photovoltaic solar energy systems from design to implementation."
}
```

## 5. Heading Hierarchy

```
h1: Photon Engineering Realm — Your Experts in Solar & Engineering
h2: Our Services
  h3: Solar Energy Solutions
  h3: Wind Energy Solutions
  h3: HVAC Solutions
  h3: Fire Detection & Protection
  h3: Elevators & Escalators
  h3: Building Management Systems
  h3: Plumbing Solutions
  h3: Lightning Protection
h2: Why Choose PER
  h3: Integrity
  h3: Expertise
  h3: Client-Centric
  h3: Sustainability
h2: Industries We Serve
h2: Build Your Dream Project with PER
h2: Contact Us
```

- Exactly ONE `<h1>` per page
- Logical H1 → H2 → H3 hierarchy with no skipped levels

## 6. Security Headers

| Header                    | Value                                      |
|---------------------------|-------------------------------------------|
| Content-Security-Policy   | default-src 'self'; img-src 'self' data:; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' |
| X-Content-Type-Options    | nosniff                                   |
| X-Frame-Options           | DENY                                      |
| Referrer-Policy           | strict-origin-when-cross-origin           |
| Permissions-Policy        | camera=(), microphone=(), geolocation=()  |
| Strict-Transport-Security | max-age=63072000; includeSubDomains       |

## 7. robots.txt

```
User-agent: *
Allow: /
Sitemap: https://www.per.com.pk/sitemap.xml
```

## 8. sitemap.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.per.com.pk</loc>
    <lastmod>2026-02-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```
