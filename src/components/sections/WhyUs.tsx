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
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                {/* Left Column: Text Content */}
                <AnimatedEntry>
                    <div className="flex h-full flex-col justify-center">
                        <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-text-secondary">
                            Our Values
                        </span>
                        <h2 className="mb-6 text-4xl font-extrabold tracking-tighter text-text-primary md:text-5xl">
                            Why Choose PER?
                        </h2>
                        <p className="mb-10 text-lg leading-relaxed text-text-secondary">
                            At Photon Engineering Realm, we don&apos;t just build systems; we build
                            trust. Our commitment to excellence, sustainability, and
                            client-centric innovation sets us apart in the engineering sector.
                            Partner with us to experience a realm beyond possible.
                        </p>
                        <div className="flex">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-3 font-semibold text-text-primary transition-all hover:gap-4 hover:text-text-secondary"
                            >
                                <span className="underline decoration-white/30 underline-offset-8 transition-colors hover:decoration-white">Discuss Your Next Project</span>
                                <span aria-hidden="true">&rarr;</span>
                            </a>
                        </div>
                    </div>
                </AnimatedEntry>

                {/* Right Column: Key Value Pillars */}
                <div className="grid gap-4 sm:grid-cols-2">
                    {VALUES.map((value, index) => (
                        <AnimatedEntry key={value.id} delay={index * 100}>
                            <div className="flex h-full flex-col gap-4 rounded-none border border-white/5 bg-transparent p-8 transition-colors hover:border-white/20 hover:bg-white/5">
                                <div className="flex h-12 w-12 items-center justify-center rounded-none bg-white/5 text-xl text-text-primary">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-bold tracking-tight text-text-primary">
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
