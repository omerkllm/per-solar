"use client";

import { useState } from "react";
import { INDUSTRIES } from "@/lib/constants";
import AnimatedEntry from "@/components/ui/AnimatedEntry";

export default function Industries() {
    const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
    const activeIndustry = INDUSTRIES.find(i => i.id === activeId) || INDUSTRIES[0];

    return (
        <section id="industries" className="relative w-full bg-white text-black overflow-hidden font-light min-h-[60vh] flex flex-col pt-16 pb-16 md:pt-24 md:pb-24 border-t border-black/10">

            {/* Top Tabs Grid */}
            <div className="w-full max-w-[1700px] mx-auto border-b border-black/10 z-20 relative">
                <div className="grid grid-cols-2 md:grid-cols-4 w-full">
                    {INDUSTRIES.map((industry, index) => {
                        const isActive = activeId === industry.id;
                        return (
                            <div
                                key={industry.id}
                                onClick={() => setActiveId(industry.id)}
                                className={`relative h-[70px] lg:h-[90px] p-4 lg:p-6 flex items-center border-r border-black/10 last:border-r-0 cursor-pointer transition-colors duration-300 ${isActive ? 'bg-white' : 'bg-[#F5F6F8] hover:bg-[#EAECEF]'}`}
                            >
                                <h3
                                    className={`text-lg sm:text-xl lg:text-2xl font-medium leading-[1.1] transition-colors ${isActive ? 'text-black' : 'text-black/60'}`}
                                    style={{ letterSpacing: "-0.08em" }}
                                >
                                    {industry.title.split(' & ').map((part, i, arr) => (
                                        <span key={i}>
                                            {part}
                                            {i < arr.length - 1 && <><br className="hidden lg:block" />& </>}
                                        </span>
                                    ))}
                                </h3>

                                {/* Decorative Orange Square */}
                                <div className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-[#E65C00] z-30" />
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Bottom Split Area */}
            <div className="w-full max-w-[1700px] mx-auto flex flex-col lg:flex-row flex-grow relative bg-white">

                {/* Left Side: Text Details */}
                <div className="w-full lg:w-[55%] xl:w-[60%] flex flex-col py-10 px-6 lg:py-16 lg:px-10 xl:px-12 z-10">

                    {/* Header Row */}
                    <AnimatedEntry className="flex justify-between items-start w-full mb-6 lg:mb-8">
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] leading-[0.9] font-normal text-black" style={{ letterSpacing: "-0.08em" }}>
                            Industries We<br />Serve
                        </h2>

                        <a href="#contact" className="hidden sm:flex text-sm tracking-[0em] font-medium items-center gap-4 text-black border-l border-black/10 pl-6 h-fit pt-2 hover:text-[#E65C00] transition-colors">
                            Discuss project <span className="text-lg font-light">↓</span>
                        </a>
                    </AnimatedEntry>

                    {/* Dynamic Details Block */}
                    <div className="flex-grow flex flex-col justify-end w-full border-t border-black/10 pt-4 mt-auto">
                        <span className="text-[10px] uppercase tracking-widest font-semibold mb-2 text-black/50">
                            Industry Focus
                        </span>

                        <AnimatedEntry key={activeIndustry.id} className="w-full">
                            <h3 className="text-base sm:text-lg lg:text-xl font-medium text-black max-w-[95%] mb-4" style={{ letterSpacing: "-0.08em" }}>
                                {activeIndustry.title}
                            </h3>

                            {/* Tags Grid */}
                            <div className="flex flex-wrap gap-3 mb-6">
                                {activeIndustry.tags?.map((tag, idx) => (
                                    <span
                                        key={idx}
                                        className="inline-block bg-[#F5F5F5] border-l-[4px] border-l-[#DCDCDC] text-black/80 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-r-sm"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-end w-full">
                                <span className="text-sm text-black/50 tracking-widest uppercase">{new Date().toISOString().split('T')[0]}</span>

                                <button className="flex items-center justify-center p-2 hover:bg-[#F5F6F8] transition-colors cursor-pointer group">
                                    <span className="text-xl font-light text-black/50 group-hover:text-black mr-2">{"["}</span>
                                    <img src="/images/arrow-next.svg" alt="View" className="w-6 h-6 object-contain opacity-50 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 group-hover:translate-y-1" />
                                    <span className="text-xl font-light text-black/50 group-hover:text-black ml-2">{"]"}</span>
                                </button>
                            </div>
                        </AnimatedEntry>
                    </div>

                </div>

                {/* Right Side: Image */}
                <div className="w-full lg:w-[45%] xl:w-[40%] h-[400px] lg:h-auto lg:min-h-[75vh] relative border-l border-black/10 flex-grow bg-[#EAECEF]">
                    <AnimatedEntry key={`img-${activeIndustry.id}`} className="absolute inset-0 w-full h-full">
                        <img
                            src={`/images/industry-${activeIndustry.id}.jpg`}
                            alt={activeIndustry.title}
                            className="absolute inset-0 w-full h-full object-cover"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                if (target.src.includes('.jpg')) {
                                    // Try PNG first if JPG fails
                                    target.src = `/images/industry-${activeIndustry.id}.png`;
                                } else if (target.src.includes('.png')) {
                                    // Native fallback if BOTH specific JPG and PNG fail
                                    target.src = '/images/why-us-hero.jpg';
                                }
                            }}
                        />
                    </AnimatedEntry>
                </div>

            </div>
        </section>
    );
}
