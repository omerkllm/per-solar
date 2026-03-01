/**
 * PER Landing Page — Content Data Constants
 * All content sourced from spec.md and www.per.com.pk research
 * Per constitution Principle VII: Zero Hallucinations
 */

import type {
    Service,
    Industry,
    ValuePillar,
    ContactChannel,
    SocialLink,
    NavItem,
} from "@/types";

// ========================================
// Navigation Items
// ========================================

export const NAV_ITEMS: NavItem[] = [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-choose-us" },
    { label: "Industries", href: "#industries" },
    { label: "Contact", href: "#contact" },
];

// ========================================
// 8 Engineering Services
// ========================================

export const SERVICES: Service[] = [
    {
        id: "solar-energy",
        title: "Solar Energy Solutions",
        description:
            "Photovoltaic solar energy systems from design to implementation, harnessing the power of the sun for sustainable energy generation.",
        icon: "☀️",
    },
    {
        id: "wind-energy",
        title: "Wind Energy Solutions",
        description:
            "Comprehensive wind energy systems engineering and installation for clean, renewable power generation.",
        icon: "🌬️",
    },
    {
        id: "hvac",
        title: "HVAC Solutions",
        description:
            "Advanced heating, ventilation, and air conditioning systems ensuring optimal comfort and energy efficiency.",
        icon: "❄️",
    },
    {
        id: "fire-protection",
        title: "Fire Detection & Protection",
        description:
            "Complete fire detection, alarm, and protection systems safeguarding lives and assets with cutting-edge technology.",
        icon: "🔥",
    },
    {
        id: "elevators",
        title: "Elevators & Escalators",
        description:
            "Elevators, escalators, and moving walkways designed for safety, reliability, and seamless vertical transportation.",
        icon: "🛗",
    },
    {
        id: "bms",
        title: "Building Management Systems",
        description:
            "Intelligent building management systems integrating all mechanical and electrical systems for centralized control.",
        icon: "🏢",
    },
    {
        id: "plumbing",
        title: "Plumbing Solutions",
        description:
            "Complete plumbing, water supply, and drainage systems engineered for efficiency and long-term reliability.",
        icon: "🔧",
    },
    {
        id: "lightning-protection",
        title: "Lightning Protection",
        description:
            "Advanced lightning protection systems shielding structures and critical equipment from electrical surges.",
        icon: "⚡",
    },
];

// ========================================
// 4 Value Pillars
// ========================================

export const VALUES: ValuePillar[] = [
    {
        id: "integrity",
        title: "Integrity",
        description:
            "We deliver honest, ethical, and transparent services — building trust through every project we undertake.",
        icon: "🛡️",
        subPoints: [
            { title: "Transparent Operations", code: "PER: INT/OPR\nREV: 01" },
            { title: "Ethical Standards", code: "PER: INT/ETH\nREV: 02" },
            { title: "Honest Client Relations", code: "PER: INT/CLR\nREV: 01" },
            { title: "Regulatory Compliance", code: "PER: INT/REG\nREV: 03" },
        ]
    },
    {
        id: "expertise",
        title: "Expertise",
        description:
            "Our team upholds global standards, bringing innovative solutions backed by deep engineering knowledge.",
        icon: "🎯",
        subPoints: [
            { title: "Global Standards", code: "PER: EXP/GLS\nREV: 04" },
            { title: "Innovative Solutions", code: "PER: EXP/INN\nREV: 02" },
            { title: "Deep Domain Knowledge", code: "PER: EXP/DDK\nREV: 01" },
            { title: "Continuous Learning", code: "PER: EXP/CNL\nREV: 03" },
        ]
    },
    {
        id: "client-centric",
        title: "Client-Centric",
        description:
            "We build long-term relationships by prioritizing our clients' needs and delivering tailored solutions.",
        icon: "🤝",
        subPoints: [
            { title: "Tailored Solutions", code: "PER: CLT/TLS\nREV: 01" },
            { title: "Long-term Partnerships", code: "PER: CLT/LTP\nREV: 05" },
            { title: "Proactive Support", code: "PER: CLT/PRO\nREV: 02" },
            { title: "Needs Prioritization", code: "PER: CLT/NDP\nREV: 01" },
        ]
    },
    {
        id: "sustainability",
        title: "Sustainability",
        description:
            "We champion eco-friendly practices, integrating sustainable engineering into every project.",
        icon: "🌱",
        subPoints: [
            { title: "Eco-friendly Practices", code: "PER: SUS/ECO\nREV: 02" },
            { title: "Resource Efficiency", code: "PER: SUS/RES\nREV: 01" },
            { title: "Green Technologies", code: "PER: SUS/GRN\nREV: 04" },
            { title: "Carbon Footprint Reduction", code: "PER: SUS/CFR\nREV: 03" },
        ]
    },
];

// ========================================
// 4 Target Industries
// ========================================

export const INDUSTRIES: Industry[] = [
    {
        id: "civic-commercial",
        title: "Civic & Commercial",
        description:
            "Offices, retail spaces, residential complexes, and cultural centers.",
        tags: ["Offices", "Retail spaces", "Residential complexes", "Cultural centers"]
    },
    {
        id: "power-renewable",
        title: "Power & Renewable Energy",
        description:
            "Power generation, transmission, and distribution infrastructure.",
        tags: ["Power generation", "Transmission", "Distribution infrastructure"]
    },
    {
        id: "heavy-industry",
        title: "Heavy Industry",
        description:
            "Food processing, pharmaceuticals, and material handling facilities.",
        tags: ["Food processing", "Pharmaceuticals", "Material handling facilities"]
    },
    {
        id: "telecommunications",
        title: "Telecommunications",
        description: "Data centers and infrastructure cabling solutions.",
        tags: ["Data centers", "Infrastructure cabling"]
    },
];

// ========================================
// Contact Channels
// ========================================

export const CONTACT_CHANNELS: ContactChannel[] = [
    {
        type: "email",
        label: "Email",
        value: "info@per.com.pk",
        href: "mailto:info@per.com.pk",
        icon: "✉️",
    },
    {
        type: "phone",
        label: "Phone",
        value: "0300 032 0737",
        href: "tel:+923000320737",
        icon: "📞",
    },
    {
        type: "address",
        label: "Address",
        value: "409-E Jubilee Town, Lahore, Pakistan",
        href: "https://maps.google.com/?q=409-E+Jubilee+Town+Lahore+Pakistan",
        icon: "📍",
    },
];

// ========================================
// Social Links
// ========================================

export const SOCIAL_LINKS: SocialLink[] = [
    {
        platform: "Instagram",
        url: "https://www.instagram.com/photonengineeringrealm",
        icon: "instagram",
        label: "Follow PER on Instagram",
    },
    {
        platform: "LinkedIn",
        url: "https://www.linkedin.com/company/photon-engineering-realm/",
        icon: "linkedin",
        label: "Connect with PER on LinkedIn",
    },
    {
        platform: "Facebook",
        url: "https://www.facebook.com/photonengineering/",
        icon: "facebook",
        label: "Like PER on Facebook",
    },
];

// ========================================
// Company Info
// ========================================

export const COMPANY = {
    name: "Photon Engineering Realm",
    shortName: "PER",
    tagline: "Realm Beyond Possible",
    valueProposition:
        "Your Experts In Solar Panels, HVAC Systems, Fire Safety, And Elevators.",
    introduction:
        "Where innovation and expertise come together to redefine engineering excellence. From harnessing solar power to ensuring safety and comfort in your spaces, we provide cutting-edge solutions tailored to your needs.",
    phone: "+923000320737",
    email: "info@per.com.pk",
    address: "409-E Jubilee Town, Lahore, Pakistan",
    url: "https://www.per.com.pk",
} as const;
