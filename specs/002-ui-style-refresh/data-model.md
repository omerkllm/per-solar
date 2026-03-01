# Data Model: SEO & QA Testing

**Feature Branch**: `002-ui-style-refresh`

*Note: Since this is a frontend-only refresh focused on styling, SEO, and visual bug fixes, there are no traditional database schema changes. The data model changes reflect SEO metadata structures in Next.js.*

## 1. Next.js Metadata Object (SEO)
The global `Metadata` object to be exported from `app/layout.tsx` and overriding `app/page.tsx` will follow this structure:

```ts
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Photon Engineering Realm | Premium Solutions',
  description: 'Photon Engineering Realm delivers cutting-edge infrastructure and energy solutions.',
  openGraph: {
    title: 'Photon Engineering Realm',
    description: 'Engineering solutions for a better future',
    url: 'https://photonengineering.com', // Placeholder
    siteName: 'Photon',
    images: [
      {
        url: '/images/og-image.webp',
        width: 1200,
        height: 630,
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  },
};
```

## 2. Local Constants (`src/lib/constants.ts`)
We will audit `constants.ts` to ensure the structure strictly aligns with what strictly drives the UI components, removing any unused schema items.
