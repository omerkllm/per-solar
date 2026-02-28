/**
 * PER Landing Page — JSON-LD Structured Data Generators
 * Per seo-contract.md Section 4
 */

import { COMPANY, SERVICES, SOCIAL_LINKS } from "./constants";

export function generateOrganizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: COMPANY.name,
        alternateName: COMPANY.shortName,
        url: COMPANY.url,
        logo: `${COMPANY.url}/logo.png`,
        sameAs: SOCIAL_LINKS.map((link) => link.url),
    };
}

export function generateLocalBusinessSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: COMPANY.name,
        alternateName: COMPANY.shortName,
        description: `Expert engineering services including solar panel installation, HVAC, fire safety, elevators, and building management systems in Lahore, Pakistan.`,
        url: COMPANY.url,
        telephone: COMPANY.phone,
        email: COMPANY.email,
        address: {
            "@type": "PostalAddress",
            streetAddress: "409-E Jubilee Town",
            addressLocality: "Lahore",
            addressCountry: "PK",
        },
        geo: {
            "@type": "GeoCoordinates",
            latitude: "31.5204",
            longitude: "74.3587",
        },
        openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
            ],
            opens: "09:00",
            closes: "18:00",
        },
    };
}

export function generateServiceSchemas() {
    return SERVICES.map((service) => ({
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: service.title,
        provider: {
            "@type": "Organization",
            name: COMPANY.name,
        },
        areaServed: {
            "@type": "City",
            name: "Lahore",
        },
        description: service.description,
    }));
}

export function generateAllStructuredData() {
    return [
        generateOrganizationSchema(),
        generateLocalBusinessSchema(),
        ...generateServiceSchemas(),
    ];
}
