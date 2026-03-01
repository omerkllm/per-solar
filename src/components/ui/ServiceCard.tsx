"use client";

import type { Service } from "@/types";

interface ServiceCardProps {
    service: Service;
    index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
    return (
        <div
            className="group relative flex flex-col items-center justify-center p-8 transition-all duration-300 border-b border-black/10 sm:border-r sm:[&:nth-child(2n)]:border-r-0 hover:border-transparent cursor-pointer flex-grow min-h-[300px]"
            style={{ animationDelay: `${index * 50}ms` }}
        >
            {/* Hover Background - Expands perfectly to cover borders */}
            <div className="absolute top-[-1px] left-[-1px] right-[-1px] bottom-[-1px] z-0 bg-[#F5F6F8] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Corner Accents (visible only on hover) */}
            <div className="absolute top-[-2px] left-[-2px] w-1.5 h-1.5 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
            <div className="absolute top-[-2px] right-[-2px] w-1.5 h-1.5 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
            <div className="absolute bottom-[-2px] left-[-2px] w-1.5 h-1.5 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
            <div className="absolute bottom-[-2px] right-[-2px] w-1.5 h-1.5 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

            {/* Static Content (Icon/Title/Desc) */}
            <div className="relative z-10 flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-4">
                <h3
                    className="text-xl sm:text-2xl font-normal text-[#0A1118] transition-colors max-w-[200px] text-center"
                    style={{ letterSpacing: "-0.08em" }}
                >
                    {service.title.replace(" Solutions", "")}
                </h3>
            </div>

            {/* Hover Content (Learn More) */}
            <div className="absolute bottom-10 left-0 right-0 z-10 flex justify-center opacity-0 transition-all duration-300 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 text-[#0A1118]">
                <span className="text-sm font-light tracking-[-0.08em] flex items-center gap-4">
                    <span className="text-xl font-light">{"["}</span>
                    Learn more
                    <span className="text-xl font-light">{"]"}</span>
                </span>
            </div>
        </div>
    );
}
