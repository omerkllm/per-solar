"use client";

import { useState } from "react";
import Image from "next/image";
import { SERVICES } from "@/lib/constants";
import AnimatedEntry from "@/components/ui/AnimatedEntry";
import ServiceCard from "@/components/ui/ServiceCard";

const CATEGORY_MAPPING: Record<string, string[]> = {
    "Energy": ["solar-energy", "wind-energy"],
    "Infrastructure": ["hvac", "plumbing", "elevators"],
    "Safety & Automation": ["fire-protection", "bms", "lightning-protection"]
};

export default function Services() {
    const categories = Object.keys(CATEGORY_MAPPING);
    const [activeCategory, setActiveCategory] = useState(categories[0]);

    const activeServices = SERVICES.filter(service => CATEGORY_MAPPING[activeCategory].includes(service.id));

    const currentIndex = categories.indexOf(activeCategory);

    const handlePrev = () => {
        setActiveCategory(categories[(currentIndex - 1 + categories.length) % categories.length]);
    };

    const handleNext = () => {
        setActiveCategory(categories[(currentIndex + 1) % categories.length]);
    };

    return (
        <section id="services" className="relative w-full bg-white text-black overflow-hidden font-light min-h-screen pb-8 md:pb-16 lg:pb-24">
            <div className="mx-auto w-full max-w-[1700px]">

                <AnimatedEntry>
                    {/* Top Top Header */}
                    <div className="w-full pt-4 pb-6 md:pt-10 md:pb-10 text-center px-4">
                        <h2
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-[4.5rem] leading-[1] font-normal text-[#0A1118]"
                            style={{ letterSpacing: "-0.08em" }}
                        >
                            High level of offered<br className="hidden md:block" />solutions and services
                        </h2>
                    </div>
                </AnimatedEntry>

                {/* Main Split Interface */}
                <div className="flex flex-col lg:flex-row w-full relative border-t border-black/10">

                    {/* LEFT COLUMN: Sticky Categories */}
                    <div className="w-full lg:w-[40%] xl:w-[35%] lg:sticky lg:top-0 h-auto lg:h-[60vh] flex flex-col py-8 lg:py-16 px-8 lg:px-16 border-b lg:border-b-0 border-black/10 z-30">
                        <div className="flex flex-col gap-2">
                            {categories.map((category) => (
                                <h3
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`text-xl sm:text-2xl lg:text-3xl leading-[1.2] font-normal transition-colors duration-300 cursor-pointer 
                                        ${activeCategory === category ? "text-black" : "text-[#B3B3B3] hover:text-[#808080]"}`}
                                    style={{ letterSpacing: "-0.08em" }}
                                >
                                    {category}
                                </h3>
                            ))}
                        </div>

                        {/* Navigation Arrows */}
                        <div className="flex gap-0 mt-6 lg:mt-8 items-center">
                            <button
                                onClick={handlePrev}
                                className="group flex items-center justify-center p-1 cursor-pointer"
                                aria-label="Previous Category"
                            >
                                <Image
                                    src="/images/arrow-prev.svg"
                                    alt="Previous Category"
                                    width={40}
                                    height={40}
                                    className="object-contain opacity-30 group-hover:opacity-100 transition-opacity"
                                />
                            </button>
                            <button
                                onClick={handleNext}
                                className="group flex items-center justify-center p-1 cursor-pointer"
                                aria-label="Next Category"
                            >
                                <Image
                                    src="/images/arrow-next.svg"
                                    alt="Next Category"
                                    width={40}
                                    height={40}
                                    className="object-contain opacity-30 group-hover:opacity-100 transition-opacity"
                                />
                            </button>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Scrolling Service Grid */}
                    <div className="w-full lg:w-[60%] xl:w-[65%] relative z-10 flex flex-col min-h-[40vh] lg:min-h-[60vh] pl-0 lg:pl-12 pr-4 md:pr-12 lg:pr-16 pt-6 lg:pt-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 content-start border-l border-t border-black/10">
                            {activeServices.map((service, index) => (
                                <AnimatedEntry key={`${activeCategory}-${service.id}`} delay={index * 50} className="h-full">
                                    <ServiceCard
                                        service={service}
                                        index={index}
                                    />
                                </AnimatedEntry>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
