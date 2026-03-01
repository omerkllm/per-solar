"use client";

import { useState } from "react";
import Image from "next/image";
import { VALUES } from "@/lib/constants";
import AnimatedEntry from "@/components/ui/AnimatedEntry";

export default function WhyUs() {
    const [activeId, setActiveId] = useState(VALUES[0].id);
    const activeValue = VALUES.find(v => v.id === activeId) || VALUES[0];

    return (
        <section id="why-choose-us" className="relative w-full bg-white text-black overflow-hidden font-light min-h-screen">

            {/* Top Hero-like block */}
            <div className="w-full h-[30vh] md:h-[35vh] bg-[#0A1118] relative flex flex-col justify-center px-4 md:px-16">
                <div className="absolute inset-0 overflow-hidden bg-black">
                    {/* Placeholder image, ready for user image upload */}
                    <Image
                        src="/images/why-us-hero.jpg"
                        alt="Why Us Banner"
                        fill
                        className="object-cover object-bottom opacity-80"
                        onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                        }}
                    />
                </div>

                <AnimatedEntry className="relative z-10 w-full max-w-[1700px] mx-auto flex h-full items-center">
                    <h2 className="text-4xl sm:text-5xl lg:text-[5rem] leading-[1] font-normal text-white" style={{ letterSpacing: "-0.08em" }}>
                        Engineering solutions<br className="hidden md:block" />for a better future
                    </h2>
                </AnimatedEntry>
            </div>

            {/* Bottom Interactive Block */}
            <div className="w-full py-10 md:py-16 px-4 md:px-16 mx-auto max-w-[1700px] flex flex-col items-center">

                <AnimatedEntry>
                    <h3 className="text-4xl sm:text-5xl lg:text-7xl text-black font-normal mb-8 text-center" style={{ letterSpacing: "-0.08em" }}>
                        Why us
                    </h3>
                </AnimatedEntry>

                {/* Tabs Segmented Control */}
                <AnimatedEntry delay={100} className="w-full flex justify-center mb-10">
                    <div className="flex flex-wrap justify-center bg-[#F5F6F8] p-1">
                        {VALUES.map((val) => {
                            const isActive = activeId === val.id;
                            return (
                                <button
                                    key={val.id}
                                    onClick={() => setActiveId(val.id)}
                                    className={`px-8 py-4 text-sm sm:text-base font-medium transition-colors duration-300 ${isActive
                                        ? "bg-[#1A1A1A] text-white"
                                        : "bg-transparent text-[#7A7A7A] hover:text-black"
                                        }`}
                                    style={{ letterSpacing: "-0.08em" }}
                                >
                                    {val.title}
                                </button>
                            );
                        })}
                    </div>
                </AnimatedEntry>

                {/* Grid */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {activeValue.subPoints.map((point, i) => (
                        <AnimatedEntry key={`${activeId}-${i}`} delay={i * 100} className="w-full">
                            <div tabIndex={0} className="group relative w-full h-[200px] lg:h-[240px] border border-black/10 flex flex-col justify-between p-5 md:p-6 overflow-hidden bg-white hover:bg-[#F5F6F8] focus:bg-[#F5F6F8] active:bg-[#F5F6F8] transition-colors cursor-pointer outline-none">

                                {/* Image Overlay (if point.image is provided in future) */}
                                {point.image && (
                                    <Image src={point.image} alt={point.title} fill className="object-cover opacity-0 group-hover:opacity-100 group-focus:opacity-100 group-active:opacity-100 transition-opacity z-0" />
                                )}

                                {/* Title */}
                                <h4 className={`text-xl sm:text-2xl font-medium leading-[1.1] max-w-[85%] relative z-10 transition-colors ${point.image ? "group-hover:text-white group-focus:text-white group-active:text-white" : "text-black"}`} style={{ letterSpacing: "-0.08em" }}>
                                    {point.title}
                                </h4>

                                {/* Bottom Code */}
                                <div className={`text-[10px] sm:text-[11px] text-right uppercase tracking-[0.2em] whitespace-pre-line relative z-10 transition-colors ${point.image ? "group-hover:text-white/70 group-focus:text-white/70 group-active:text-white/70" : "text-[#9A9EA6]"}`}>
                                    {point.code}
                                </div>

                                {/* Hover Icon (Decorative Arrow) */}
                                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-30 group-focus:opacity-30 group-active:opacity-30 transition-opacity duration-300 pointer-events-none z-10 ${point.image ? "text-white" : "text-black"}`}>
                                    <Image src="/images/arrow-next.svg" alt="Arrow" width={40} height={40} className="object-contain" />
                                </div>
                            </div>
                        </AnimatedEntry>
                    ))}
                </div>
            </div>
        </section>
    );
}
