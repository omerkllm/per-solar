/**
 * Navbar — Sticky navigation bar with smooth scrolling
 * T020 [US6]: Logo, nav links, transparent-to-solid scroll transition, mobile hamburger
 * Per FR-007, FR-021
 */

"use client";

import { useState, useEffect } from "react";
import { NAV_ITEMS } from "@/lib/constants";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string
    ) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
        setIsMobileMenuOpen(false);
    };

    return (
        <nav
            className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${isScrolled
                    ? "bg-bg-primary/95 shadow-lg shadow-black/10 backdrop-blur-md"
                    : "bg-transparent"
                }`}
            aria-label="Main navigation"
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-12">
                {/* Logo / Brand */}
                <a
                    href="#hero"
                    onClick={(e) => handleNavClick(e, "#hero")}
                    className="text-lg font-bold tracking-tight text-text-primary transition-colors hover:text-accent"
                >
                    PER<span className="text-accent">.</span>
                </a>

                {/* Desktop Nav Links */}
                <ul className="hidden items-center gap-8 md:flex">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Desktop CTA */}
                <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, "#contact")}
                    className="hidden rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-bg-primary transition-colors hover:bg-accent-hover md:inline-flex"
                >
                    Get in Touch
                </a>

                {/* Mobile Hamburger */}
                <button
                    type="button"
                    className="flex flex-col gap-1.5 md:hidden"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMobileMenuOpen}
                >
                    <span
                        className={`block h-0.5 w-6 bg-text-primary transition-all duration-300 ${isMobileMenuOpen ? "translate-y-2 rotate-45" : ""
                            }`}
                    />
                    <span
                        className={`block h-0.5 w-6 bg-text-primary transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : ""
                            }`}
                    />
                    <span
                        className={`block h-0.5 w-6 bg-text-primary transition-all duration-300 ${isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
                            }`}
                    />
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`overflow-hidden transition-all duration-300 md:hidden ${isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="border-t border-border bg-bg-primary/95 px-6 py-4 backdrop-blur-md">
                    <ul className="flex flex-col gap-4">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    onClick={(e) => handleNavClick(e, item.href)}
                                    className="block text-base font-medium text-text-secondary transition-colors hover:text-text-primary"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a
                                href="#contact"
                                onClick={(e) => handleNavClick(e, "#contact")}
                                className="mt-2 inline-flex w-full justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-bg-primary transition-colors hover:bg-accent-hover"
                            >
                                Get in Touch
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
