/**
 * About Section — Company Intro
 * T032 [US5]: H2 "Build Your Dream Project with PER", intro paragraph, AnimatedEntry
 * Per FR-009
 */

import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedEntry from "@/components/ui/AnimatedEntry";
import { CONTACT_CHANNELS } from "@/lib/constants";

export default function About() {
    const phoneChannel = CONTACT_CHANNELS.find((c) => c.type === "phone");

    return (
        <SectionWrapper id="about" variant="default">
            <AnimatedEntry>
                <div className="mx-auto max-w-4xl text-center">
                    <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-text-secondary">
                        Our Mission
                    </span>
                    <h2 className="mb-6 text-4xl font-extrabold tracking-tighter text-text-primary md:text-6xl">
                        Build Your Dream Project with PER
                    </h2>
                    <p className="mb-10 text-lg leading-relaxed text-text-secondary md:text-xl">
                        Where innovation and expertise come together to redefine engineering
                        excellence. From harnessing solar power to ensuring safety and
                        comfort, we offer unparalleled solutions across multiple disciplines.
                    </p>
                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <a
                            href="#contact"
                            className="inline-flex h-12 w-full items-center justify-center rounded-none bg-text-primary px-8 font-semibold text-bg-primary transition-colors hover:bg-text-secondary sm:w-auto"
                        >
                            Start Consulting
                        </a>
                        {phoneChannel && (
                            <a
                                href={phoneChannel.href}
                                className="inline-flex h-12 w-full items-center justify-center rounded-none border border-white/20 bg-transparent px-8 font-semibold text-text-primary transition-colors hover:bg-white/5 sm:w-auto"
                            >
                                Call Us Now
                            </a>
                        )}
                    </div>
                </div>
            </AnimatedEntry>
        </SectionWrapper>
    );
}
