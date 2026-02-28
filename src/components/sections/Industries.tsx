/**
 * Industries We Serve — 4 Industry Cards
 * T029 [US4]: H2, 4-column responsive grid, AnimatedEntry, SectionWrapper
 * Per FR-004, FR-010
 */

import { INDUSTRIES } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedEntry from "@/components/ui/AnimatedEntry";

export default function Industries() {
    return (
        <SectionWrapper id="industries" variant="surface">
            <AnimatedEntry>
                {/* Section Header */}
                <div className="mb-12 text-center">
                    <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
                        Sectors We Empower
                    </span>
                    <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
                        Industries We Serve
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-text-secondary">
                        Our engineering solutions are tailored to meet the rigorous demands of
                        diverse sectors, ensuring compliance, safety, and operational efficiency.
                    </p>
                </div>
            </AnimatedEntry>

            {/* Industries Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {INDUSTRIES.map((industry, index) => (
                    <AnimatedEntry key={industry.id} delay={index * 100}>
                        <div className="group relative overflow-hidden rounded-xl border border-border bg-bg-surface p-8 transition-all duration-300 hover:border-accent hover:bg-bg-surface-hover hover:shadow-lg hover:shadow-accent/10">
                            <h3 className="mb-3 text-xl font-bold text-text-primary transition-colors group-hover:text-accent">
                                {industry.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-text-muted">
                                {industry.description}
                            </p>

                            {/* Decorative Accent Glow */}
                            <div className="absolute -bottom-1 -right-1 h-12 w-12 rounded-tl-3xl bg-accent opacity-0 transition-opacity group-hover:opacity-20 blur-xl" />
                        </div>
                    </AnimatedEntry>
                ))}
            </div>
        </SectionWrapper>
    );
}
