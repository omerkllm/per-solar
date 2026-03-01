/**
 * Industries We Serve — 4 Industry Cards
 * T029 [US4]: H2, 4-column responsive grid, AnimatedEntry, SectionWrapper
 * Per FR-004, FR-010
 */

import { INDUSTRIES } from "@/lib/constants";
import AnimatedEntry from "@/components/ui/AnimatedEntry";

export default function Industries() {
    return (
        <section id="industries" className="relative bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 md:px-12">
                <AnimatedEntry>
                    {/* Section Header - Dark Text */}
                    <div className="mb-16 md:w-1/2">
                        <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-black/60">
                            Engineering Physical Spaces
                        </span>
                        <h2 className="mb-6 text-4xl font-extrabold tracking-tighter text-black md:text-5xl lg:text-6xl">
                            Industries We Serve
                        </h2>
                        <p className="max-w-xl text-lg leading-relaxed text-black/70">
                            Our engineering solutions are tailored to meet the rigorous demands of
                            diverse sectors, ensuring compliance, safety, and operational efficiency.
                        </p>
                    </div>
                </AnimatedEntry>

                {/* Industries List / Grid - Minimalist approach */}
                <div className="grid gap-0 border-t border-black/10 sm:grid-cols-2 lg:grid-cols-4">
                    {INDUSTRIES.map((industry, index) => (
                        <AnimatedEntry key={industry.id} delay={index * 100}>
                            <div className="group relative flex h-full flex-col border-b border-black/10 p-8 transition-colors hover:bg-black/5 sm:border-r sm:border-b-0 sm:[&:nth-child(2n)]:border-r-0 lg:border-b-0 lg:[&:nth-child(2n)]:border-r lg:[&:last-child]:border-r-0">
                                <h3 className="mb-4 text-2xl font-bold tracking-tight text-black transition-colors">
                                    {industry.title}
                                </h3>
                                <p className="text-base leading-relaxed text-black/60">
                                    {industry.description}
                                </p>
                            </div>
                        </AnimatedEntry>
                    ))}
                </div>
            </div>
        </section >
    );
}
