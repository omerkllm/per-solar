/**
 * Services — 8 service cards grid section
 * T025 [US2]: H2, responsive grid, AnimatedEntry, SectionWrapper
 * Per FR-002, FR-010
 */

import { SERVICES } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedEntry from "@/components/ui/AnimatedEntry";
import ServiceCard from "@/components/ui/ServiceCard";

export default function Services() {
    return (
        <SectionWrapper id="services" variant="surface">
            <AnimatedEntry>
                {/* Section Header */}
                <div className="mb-12 text-center">
                    <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-text-secondary">
                        What We Do
                    </span>
                    <h2 className="mb-6 text-4xl font-extrabold tracking-tighter text-text-primary md:text-5xl">
                        Our Services
                    </h2>
                    <p className="mx-auto max-w-2xl text-base leading-relaxed text-text-secondary">
                        From harnessing solar power to ensuring safety and comfort, we
                        deliver cutting-edge engineering solutions across 8 core
                        disciplines.
                    </p>
                </div>
            </AnimatedEntry>

            {/* Services Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICES.map((service, index) => (
                    <AnimatedEntry key={service.id} delay={index * 80}>
                        <ServiceCard service={service} index={index} />
                    </AnimatedEntry>
                ))}
            </div>
        </SectionWrapper>
    );
}
