"use client";

import { useState } from "react";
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
        <section id="services" className="relative w-full bg-white text-black overflow-hidden font-light min-h-screen pb-16 md:pb-24 lg:pb-32">
            <div className="mx-auto w-full max-w-[1700px]">

                <AnimatedEntry>
                    {/* Top Top Header */}
                    <div className="w-full pt-16 pb-8 md:pt-24 md:pb-16 text-center px-4">
                        <h2
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] leading-[1] font-normal text-[#0A1118]"
                            style={{ letterSpacing: "-0.08em" }}
                        >
                            High level of offered<br className="hidden md:block" />solutions and services
                        </h2>
                    </div>
                </AnimatedEntry>

                {/* Main Split Interface */}
                <div className="flex flex-col lg:flex-row w-full relative border-t border-black/10">

                    {/* LEFT COLUMN: Sticky Categories */}
                    <div className="w-full lg:w-[40%] xl:w-[35%] lg:sticky lg:top-0 h-auto lg:h-[80vh] flex flex-col py-12 lg:py-24 px-8 lg:px-16 border-b lg:border-b-0 border-black/10 z-30">
                        <div className="flex flex-col gap-3">
                            {categories.map((category) => (
                                <h3
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`text-2xl sm:text-3xl lg:text-4xl leading-[1.2] font-normal transition-colors duration-300 cursor-pointer 
                                        ${activeCategory === category ? "text-black" : "text-[#B3B3B3] hover:text-[#808080]"}`}
                                    style={{ letterSpacing: "-0.08em" }}
                                >
                                    {category}
                                </h3>
                            ))}
                        </div>

                        {/* Navigation Arrows */}
                        <div className="flex gap-0 mt-8 lg:mt-12 items-center">
                            <button
                                onClick={handlePrev}
                                className="group flex items-center justify-center p-1 cursor-pointer"
                                aria-label="Previous Category"
                            >
                                <img
                                    src="/images/arrow-prev.svg"
                                    alt="Previous Category"
                                    className="w-10 h-10 object-contain opacity-30 group-hover:opacity-100 transition-opacity"
                                />
                            </button>
                            <button
                                onClick={handleNext}
                                className="group flex items-center justify-center p-1 cursor-pointer"
                                aria-label="Next Category"
                            >
                                <img
                                    src="/images/arrow-next.svg"
                                    alt="Next Category"
                                    className="w-10 h-10 object-contain opacity-30 group-hover:opacity-100 transition-opacity"
                                />
                            </button>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Scrolling Service Grid */}
                    <div className="w-full lg:w-[60%] xl:w-[65%] relative z-10 flex flex-col min-h-[50vh] lg:min-h-[80vh] pl-0 lg:pl-12 pr-4 md:pr-12 lg:pr-16 pt-8 lg:pt-16">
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
