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
                    <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-accent">
                        What We Do
                    </span>
                    <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
                        Our Services
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-text-secondary">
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
