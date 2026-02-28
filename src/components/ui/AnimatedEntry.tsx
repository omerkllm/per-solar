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
}

export default function AnimatedEntry({
    children,
    className = "",
    delay = 0,
}: AnimatedEntryProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    // Fallback: Ensure content becomes visible even if observer fails
    useEffect(() => {
        const timeout = setTimeout(() => {
            if (!isVisible) setIsVisible(true);
        }, 3000); // 3-second fallback
        return () => clearTimeout(timeout);
    }, [isVisible]);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                // If it's intersecting or the element is near the viewport
                if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0, rootMargin: "100px" }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, []);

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
