/**
 * PER Landing Page — robots.txt
 * Per seo-contract.md Section 7
 */

import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: "https://www.per.com.pk/sitemap.xml",
    };
}
