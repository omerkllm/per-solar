/**
 * SectionWrapper — Reusable section container
 * T015 [US1]: Semantic <section> with consistent padding, max-width, and ID
 */

interface SectionWrapperProps {
    id: string;
    children: React.ReactNode;
    className?: string;
    variant?: "default" | "surface" | "dark";
}

export default function SectionWrapper({
    id,
    children,
    className = "",
    variant = "default",
}: SectionWrapperProps) {
    const bgVariants = {
        default: "bg-bg-primary",
        surface: "bg-bg-secondary",
        dark: "bg-bg-surface",
    };

    return (
        <section
            id={id}
            className={`px-6 py-section-mobile md:px-12 md:py-section ${bgVariants[variant]} ${className}`}
        >
            <div className="mx-auto max-w-7xl">{children}</div>
        </section>
    );
}
