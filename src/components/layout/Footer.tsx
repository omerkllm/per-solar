/**
 * Footer — Site footer with quick links, services directory, and social links
 * T021 [US6]: Semantic <footer>, quick links, services, social icons, contact info
 * Per FR-006, FR-011, FR-029
 */

import { SERVICES, SOCIAL_LINKS, CONTACT_CHANNELS, COMPANY } from "@/lib/constants";

const QUICK_LINKS = [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
];

function SocialIcon({ platform }: { platform: string }) {
    switch (platform.toLowerCase()) {
        case "instagram":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
            );
        case "linkedin":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            );
        case "facebook":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
            );
        default:
            return null;
    }
}

export default function Footer() {
    return (
        <footer className="border-t border-border bg-bg-secondary" aria-label="Site footer">
            <div className="mx-auto max-w-7xl px-6 py-16 md:px-12">
                <div className="grid gap-12 md:grid-cols-3 lg:grid-cols-4">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <a href="#hero" className="mb-4 inline-block text-xl font-bold tracking-tight text-text-primary hover:opacity-80 transition-opacity">
                            PER<span className="text-text-secondary">.</span>
                        </a>
                        <p className="mb-6 text-sm leading-relaxed text-text-muted">
                            {COMPANY.tagline}
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.platform}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="flex h-9 w-9 items-center justify-center rounded-none bg-bg-surface text-text-muted transition-all hover:bg-text-secondary hover:text-bg-primary"
                                >
                                    <SocialIcon platform={social.platform} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-primary">
                            Quick Links
                        </h3>
                        <ul className="flex flex-col gap-3">
                            {QUICK_LINKS.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-text-muted transition-colors hover:text-text-primary"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services Directory */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-primary">
                            Services
                        </h3>
                        <ul className="flex flex-col gap-3">
                            {SERVICES.slice(0, 6).map((service) => (
                                <li key={service.id}>
                                    <a
                                        href="#services"
                                        className="text-sm text-text-muted transition-colors hover:text-text-primary"
                                    >
                                        {service.title.replace(" Solutions", "")}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-primary">
                            Contact
                        </h3>
                        <ul className="flex flex-col gap-3">
                            {CONTACT_CHANNELS.map((channel) => (
                                <li key={channel.type}>
                                    <a
                                        href={channel.href}
                                        {...(channel.type !== "address"
                                            ? {}
                                            : { target: "_blank", rel: "noopener noreferrer" })}
                                        className="flex items-start gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
                                    >
                                        <span className="mt-0.5 shrink-0">{channel.icon}</span>
                                        <span>{channel.value}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
                    <p className="text-xs text-text-muted">
                        © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
                    </p>
                    <p className="text-xs text-text-muted">
                        Build your dream project with{" "}
                        <span className="font-medium text-text-primary">{COMPANY.shortName}</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
