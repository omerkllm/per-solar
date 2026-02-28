/**
 * Why Us — 4 Value Pillars section
 * T028 [US3]: H2, 4-column grid, AnimatedEntry, SectionWrapper
 * Per FR-003, FR-010
 */

import { VALUES } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedEntry from "@/components/ui/AnimatedEntry";

export default function WhyUs() {
    return (
        <SectionWrapper id="why-choose-us" variant="default">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                {/* Left Column: Text Content */}
                <AnimatedEntry>
                    <div className="flex h-full flex-col justify-center">
                        <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
                            Our Values
                        </span>
                        <h2 className="mb-6 text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
                            Why Choose PER?
                        </h2>
                        <p className="mb-8 text-lg leading-relaxed text-text-secondary">
                            At Photon Engineering Realm, we don&apos;t just build systems; we build
                            trust. Our commitment to excellence, sustainability, and
                            client-centric innovation sets us apart in the engineering sector.
                            Partner with us to experience a realm beyond possible.
                        </p>
                        <div className="flex">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 font-semibold text-accent transition-colors hover:text-accent-hover"
                            >
                                Discuss Your Next Project
                                <span aria-hidden="true">&rarr;</span>
                            </a>
                        </div>
                    </div>
                </AnimatedEntry>

                {/* Right Column: Key Value Pillars */}
                <div className="grid gap-6 sm:grid-cols-2">
                    {VALUES.map((value, index) => (
                        <AnimatedEntry key={value.id} delay={index * 100}>
                            <div className="flex flex-col gap-3 rounded-xl border border-border/50 bg-bg-surface/50 p-6 transition-colors hover:border-accent/20 hover:bg-bg-surface">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-xl text-accent">
                                    {value.icon}
                                </div>
                                <h3 className="text-lg font-semibold text-text-primary">
                                    {value.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-text-muted">
                                    {value.description}
                                </p>
                            </div>
                        </AnimatedEntry>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
}
