/**
 * PER Landing Page — sitemap.xml
 * Per seo-contract.md Section 8
 */

import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: "https://www.per.com.pk",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1.0,
        },
    ];
}
