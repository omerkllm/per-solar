/**
 * ServiceCard — Individual service card component
 * T024 [US2]: Icon, title (H3), description, hover effect
 */

import type { Service } from "@/types";

interface ServiceCardProps {
    service: Service;
    index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
    return (
        <div
            className="group rounded-none border border-white/5 bg-bg-surface p-8 transition-all duration-300 hover:border-white/20 hover:bg-white/5"
            style={{ animationDelay: `${index * 80}ms` }}
        >
            {/* Icon */}
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-none bg-white/5 text-2xl text-text-primary transition-colors group-hover:bg-white/10">
                {service.icon}
            </div>

            {/* Title */}
            <h3 className="mb-3 text-xl font-bold tracking-tight text-text-primary transition-colors group-hover:text-white">
                {service.title}
            </h3>

            {/* Description */}
            <p className="text-sm leading-relaxed text-text-muted">
                {service.description}
            </p>
        </div>
    );
}
