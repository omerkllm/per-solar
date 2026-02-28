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
            className="group rounded-xl border border-border bg-bg-surface p-6 transition-all duration-300 hover:border-accent/30 hover:bg-bg-surface-hover hover:shadow-lg hover:shadow-accent/5"
            style={{ animationDelay: `${index * 80}ms` }}
        >
            {/* Icon */}
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-2xl transition-colors group-hover:bg-accent/20">
                {service.icon}
            </div>

            {/* Title */}
            <h3 className="mb-2 text-lg font-semibold text-text-primary transition-colors group-hover:text-accent">
                {service.title}
            </h3>

            {/* Description */}
            <p className="text-sm leading-relaxed text-text-muted">
                {service.description}
            </p>
        </div>
    );
}
