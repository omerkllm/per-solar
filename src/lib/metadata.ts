/**
 * PER Landing Page — SEO Metadata Configuration
 * Per seo-contract.md Sections 1–3
 */

import type { Metadata } from "next";
import { COMPANY } from "./constants";

const siteUrl = COMPANY.url;

export const siteMetadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: "Solar Panel Installation & Engineering Services in Lahore | PER",
    description:
        "Photon Engineering Realm (PER) delivers expert solar panel installation, HVAC, fire safety, and elevator solutions in Lahore, Pakistan. Get a free consultation today.",
    alternates: {
        canonical: siteUrl,
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        type: "website",
        title: "Solar Panel Installation & Engineering Services in Lahore | PER",
        description:
            "Expert solar, HVAC, fire safety & elevator solutions in Lahore. Get a free consultation.",
        url: siteUrl,
        siteName: COMPANY.name,
        locale: "en_PK",
        images: [
            {
                url: `${siteUrl}/og-image.jpg`,
                width: 1200,
                height: 630,
                alt: `${COMPANY.name} — ${COMPANY.tagline}`,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Solar Panel Installation & Engineering Services in Lahore | PER",
        description:
            "Expert solar, HVAC, fire safety & elevator solutions in Lahore.",
        images: [`${siteUrl}/og-image.jpg`],
    },
};
