/**
 * AnimatedEntry — Intersection Observer animation wrapper
 * T016 [US1]: Fade-in + slide-up on viewport entry with configurable delay
 */

"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedEntryProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    threshold?: number;
}

export default function AnimatedEntry({
    children,
    className = "",
    delay = 0,
    threshold = 0.1,
}: AnimatedEntryProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            { threshold }
        );

        observer.observe(element);

        return () => {
            observer.unobserve(element);
        };
    }, [threshold]);

    return (
        <div
            ref={ref}
            className={`scroll-hidden ${isVisible ? "scroll-visible" : ""} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}
