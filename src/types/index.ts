/**
 * PER Landing Page — TypeScript Interfaces
 * Per data-model.md entity definitions
 */

export interface Service {
    id: string;
    title: string;
    description: string;
    icon: string;
}

export interface Industry {
    id: string;
    title: string;
    description: string;
    tags?: string[];
}

export interface ValueSubPoint {
    title: string;
    code: string;
    image?: string;
}

export interface ValuePillar {
    id: string;
    title: string;
    description: string;
    icon: string;
    subPoints: ValueSubPoint[];
}

export interface ContactChannel {
    type: "email" | "phone" | "address" | "social";
    label: string;
    value: string;
    href: string;
    icon?: string;
}

export interface SocialLink {
    platform: string;
    url: string;
    icon: string;
    label: string;
}

export interface NavItem {
    label: string;
    href: string;
}
