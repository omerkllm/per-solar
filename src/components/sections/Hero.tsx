/**
 * Hero — Full-viewport hero section with PER brand identity
 * T017 [US1]: H1, tagline, value proposition, CTA, scroll indicator
 * Per seo-contract.md heading hierarchy: H1 = company name
 */

import { COMPANY } from "@/lib/constants";

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
        >
            {/* Gradient background */}
            <div
                className="absolute inset-0 -z-10"
                style={{
                    background:
                        "radial-gradient(ellipse at 50% 0%, rgba(245, 158, 11, 0.08) 0%, transparent 60%), linear-gradient(180deg, #0a0f1c 0%, #111827 100%)",
                }}
            />

            {/* Content */}
            <div className="animate-fade-in-up max-w-4xl">
                {/* Tagline badge */}
                <div className="mb-6 inline-flex items-center rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5">
                    <span className="text-sm font-medium tracking-wide text-accent">
                        {COMPANY.tagline}
                    </span>
                </div>

                {/* H1 — Primary keyword + company name */}
                <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-text-primary md:text-6xl lg:text-7xl">
                    Engineering{" "}
                    <span className="text-accent">Excellence</span>
                    <br />
                    For A Brighter Tomorrow
                </h1>

                {/* Value proposition */}
                <p className="mx-auto mb-4 max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl">
                    {COMPANY.valueProposition}
                </p>

                <p className="mx-auto mb-10 max-w-xl text-base text-text-muted">
                    {COMPANY.introduction.substring(0, 120)}...
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                    <a
                        href="#contact"
                        className="inline-flex items-center rounded-lg bg-accent px-8 py-3.5 text-base font-semibold text-bg-primary transition-all hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/20"
                    >
                        Get a Free Consultation
                    </a>
                    <a
                        href="#services"
                        className="inline-flex items-center rounded-lg border border-border-hover px-8 py-3.5 text-base font-medium text-text-primary transition-all hover:border-accent/40 hover:bg-bg-surface"
                    >
                        Explore Services
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                <a
                    href="#services"
                    aria-label="Scroll to services section"
                    className="flex flex-col items-center gap-2 text-text-muted transition-colors hover:text-accent"
                >
                    <span className="text-xs font-medium uppercase tracking-widest">
                        Scroll
                    </span>
                    <div className="h-8 w-5 rounded-full border-2 border-current p-0.5">
                        <div className="mx-auto h-2 w-1 animate-bounce rounded-full bg-current" />
                    </div>
                </a>
            </div>
        </section>
    );
}
