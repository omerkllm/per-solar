"use client";

import AnimatedEntry from "@/components/ui/AnimatedEntry";
import { CONTACT_CHANNELS } from "@/lib/constants";

export default function About() {
    const phoneChannel = CONTACT_CHANNELS.find((c) => c.type === "phone");

    return (
        <section id="about" className="relative z-20 -mt-[2px] w-full bg-[#0A1118] text-white overflow-hidden pt-28 pb-16 md:pt-40 md:pb-24 flex items-center min-h-[50vh]">
            {/* Custom Top Drop SVG Overlay */}
            <div className="absolute top-[0px] left-0 w-full h-[40px] sm:h-[50px] md:h-[70px] z-10 text-white">
                <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="w-full h-full fill-current">
                    <path d="M0,-2 H100 V10 H85 C82,10 78,0 75,0 H25 C22,0 18,10 15,10 H0 Z" />
                </svg>
            </div>

            {/* Faint Architectural Grid Background (like reference image) */}
            <div
                className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: "linear-gradient(#4ADE80 1px, transparent 1px), linear-gradient(90deg, #4ADE80 1px, transparent 1px)", backgroundSize: "60px 60px" }}
            />

            <div className="relative z-20 mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16 flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">

                {/* Left Side: Massive Typography */}
                <div className="w-full lg:w-[50%] flex flex-col">
                    <AnimatedEntry>
                        <span className="mb-6 inline-block text-[10px] font-semibold uppercase tracking-widest text-white/50">
                            Our Mission
                        </span>
                        <h2
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[6.5rem] leading-[0.9] font-normal text-white"
                            style={{ letterSpacing: "-0.08em" }}
                        >
                            Build your<br />dream project<br />with PER.
                        </h2>
                    </AnimatedEntry>
                </div>

                {/* Right Side: Details and Actions */}
                <div className="w-full lg:w-[50%] flex flex-col lg:pl-12 xl:pl-20 border-t lg:border-t-0 lg:border-l border-white/10 pt-10 lg:pt-0">
                    <AnimatedEntry delay={100}>
                        <p className="text-base sm:text-lg lg:text-xl font-extralight text-[#9B9EA1] leading-[1.8] mb-12 max-w-[500px]" style={{ letterSpacing: "-0.08em" }}>
                            Where innovation and expertise come together to redefine engineering excellence. From harnessing solar power to ensuring safety and comfort, we offer unparalleled solutions across multiple disciplines.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="#contact"
                                className="group inline-flex h-20 items-center justify-between bg-white px-8 text-black transition-colors hover:bg-[#F5F5F5] min-w-[240px]"
                            >
                                <span className="font-semibold text-[13px] tracking-wide uppercase leading-snug">Start<br />Consulting</span>
                                <span className="text-xl font-light text-black/40 group-hover:text-black transition-colors ml-4">→</span>
                            </a>

                            {phoneChannel && (
                                <a
                                    href={phoneChannel.href}
                                    className="group inline-flex h-20 items-center justify-between border border-white/5 bg-[#0F161E] px-8 text-white transition-colors hover:bg-white/5 min-w-[240px]"
                                >
                                    <span className="font-semibold text-[13px] tracking-wide uppercase">Call Us Now</span>
                                    <span className="text-lg font-light text-white/40 group-hover:text-white transition-colors ml-4">↗</span>
                                </a>
                            )}
                        </div>
                    </AnimatedEntry>
                </div>

            </div>
        </section>
    );
}
