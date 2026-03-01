import React from "react";
import Image from "next/image";

export default function Stats() {
    return (
        <section id="stats" className="relative flex flex-col w-full bg-white text-black pt-20 pb-20 md:pt-[10vh] md:pb-[15vh]">
            <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col relative">

                {/* Top Desktop Divider with Orange Intersections */}
                <div className="relative w-full h-[1px] bg-black/10 hidden md:block z-10">
                    <div className="absolute left-[33.333%] -top-[2px] w-[5px] h-[5px] bg-[#E65C00] -translate-x-[2px]"></div>
                    <div className="absolute left-[66.666%] -top-[2px] w-[5px] h-[5px] bg-[#E65C00] -translate-x-[2px]"></div>
                </div>

                {/* Grid Column Layout - Borders reach top to connect */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 md:gap-y-0 text-black">
                    {/* Stat 1 */}
                    <div className="flex flex-col relative pt-12 pb-12 md:pb-20 md:pr-10 border-b border-black/10 md:border-b-0 text-center md:text-left">
                        <h2 className="text-[6.5rem] sm:text-[8rem] md:text-[5.5rem] lg:text-[7rem] xl:text-[9.5rem] leading-[0.85] font-light tracking-[-0.08em] mb-4 md:mb-8">
                            08
                        </h2>
                        <p
                            className="text-lg xl:text-xl leading-[1.1] font-normal mx-auto md:mx-0 max-w-[280px]"
                            style={{ letterSpacing: "-0.08em" }}
                        >
                            core engineering<br />disciplines mastered
                        </p>
                    </div>

                    {/* Stat 2 (Middle Box - Connected Top-to-Bottom Borders) */}
                    <div className="flex flex-col relative pt-12 pb-12 md:pb-20 md:px-10 md:border-x border-black/10 border-b md:border-b-0 text-center md:text-left">
                        <h2 className="text-[6.5rem] sm:text-[8rem] md:text-[5.5rem] lg:text-[7rem] xl:text-[9.5rem] leading-[0.85] font-light tracking-[-0.08em] mb-4 md:mb-8 text-[#F0753E]">
                            15+
                        </h2>
                        <p
                            className="text-lg xl:text-xl leading-[1.1] font-normal mx-auto md:mx-0 max-w-[280px]"
                            style={{ letterSpacing: "-0.08em" }}
                        >
                            years solving complex<br />infrastructure challenges
                        </p>
                    </div>

                    {/* Stat 3 */}
                    <div className="flex flex-col relative pt-12 pb-12 md:pb-20 md:pl-10 text-center md:text-left">
                        <h2 className="text-[6.5rem] sm:text-[8rem] md:text-[5.5rem] lg:text-[7rem] xl:text-[9.5rem] leading-[0.85] font-light tracking-[-0.08em] mb-4 md:mb-8">
                            50
                        </h2>
                        <p
                            className="text-lg xl:text-xl leading-[1.1] font-normal mx-auto md:mx-0 max-w-[280px]"
                            style={{ letterSpacing: "-0.08em" }}
                        >
                            facilities running on<br />PER engineering systems
                        </p>
                    </div>
                </div>

                {/* Bottom Orange Intersections */}
                <div className="relative w-full h-[1px] bg-black/10 hidden md:block z-10 mb-6 sm:mb-8 md:mb-12">
                    <div className="absolute left-[33.333%] -top-[2px] w-[5px] h-[5px] bg-[#E65C00] -translate-x-[2px]"></div>
                    <div className="absolute left-[66.666%] -top-[2px] w-[5px] h-[5px] bg-[#E65C00] -translate-x-[2px]"></div>
                </div>
            </div>

            {/* Hero / Stats Large Image Block - Pulled near the edges with small padding */}
            <div className="w-full px-4 sm:px-6 md:px-8 mt-6 md:mt-0">
                <div className="w-full relative h-[240px] sm:h-[300px] md:h-[360px] lg:h-[420px] overflow-hidden bg-black">
                    <Image
                        src="/images/stats-image.jpg"
                        alt="Engineering Machinery Infrastructure"
                        fill
                        className="object-cover object-bottom"
                    />
                </div>
            </div>
        </section>
    );
}
