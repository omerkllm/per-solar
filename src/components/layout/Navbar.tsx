"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { NAV_ITEMS } from "@/lib/constants";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isMobileMenuOpen]);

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
            className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 h-[72px] ${isScrolled && !isMobileMenuOpen ? "bg-white border-b border-black/5" : "bg-transparent"
                }`}
            aria-label="Main navigation"
        >
            <div className="flex h-full w-full items-center justify-between px-8 lg:px-12">
                {/* Left side: Logo + Links */}
                <div className="flex items-center gap-12 lg:gap-16">
                    <a
                        href="#hero"
                        onClick={(e) => handleNavClick(e, "#hero")}
                        className="flex items-center h-full"
                    >
                        <Image
                            src="/images/photon-logo-white.png"
                            alt="Photon Engineering Realm"
                            width={160}
                            height={40}
                            priority
                            className={`h-8 md:h-9 lg:h-10 w-auto object-contain transition-all duration-300 ${isScrolled && !isMobileMenuOpen ? "invert contrast-200" : ""
                                }`}
                        />
                    </a>

                    <ul className="hidden md:flex items-center gap-8">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    onClick={(e) => handleNavClick(e, item.href)}
                                    className={`text-[13px] font-light transition-colors ${isScrolled ? "text-black hover:text-[#444]" : "text-white hover:text-white"}`}
                                    style={{ letterSpacing: "-0.08em" }}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right side: Contact Us */}
                <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, "#contact")}
                    className={`hidden md:flex items-center text-[13px] font-light transition-opacity hover:opacity-70 ${isScrolled ? "text-black" : "text-white"}`}
                    style={{ letterSpacing: "-0.08em" }}
                >
                    <span className={`font-light mr-4 text-xl tracking-normal ${isScrolled ? "text-black" : "text-white"}`}>{"["}</span>
                    Contact Us
                    <span className={`font-light ml-4 text-xl tracking-normal ${isScrolled ? "text-black" : "text-white"}`}>{"]"}</span>
                </a>

                {/* Mobile Hamburger */}
                <button
                    type="button"
                    className="flex flex-col gap-1.5 md:hidden"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMobileMenuOpen}
                >
                    <span className={`block h-[2px] w-6 transition-all duration-300 ${isMobileMenuOpen ? "translate-y-2.5 rotate-45" : ""} ${isScrolled && !isMobileMenuOpen ? "bg-black" : "bg-white"}`} />
                    <span className={`block h-[2px] w-6 transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : ""} ${isScrolled && !isMobileMenuOpen ? "bg-black" : "bg-white"}`} />
                    <span className={`block h-[2px] w-6 transition-all duration-300 ${isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""} ${isScrolled && !isMobileMenuOpen ? "bg-black" : "bg-white"}`} />
                </button>
            </div>

            {/* Mobile Menu (Full Screen Overlay) */}
            <div className={`fixed inset-0 -z-10 transition-all duration-400 md:hidden bg-[#0A1118] flex flex-col justify-center px-12 ${isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
                <ul className="flex flex-col gap-6">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className="block text-3xl font-light text-white transition-opacity hover:opacity-70"
                                style={{ letterSpacing: "-0.05em" }}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                    <li className="pt-8 mt-4 border-t border-white/10">
                        <a
                            href="#contact"
                            onClick={(e) => handleNavClick(e, "#contact")}
                            className="inline-flex items-center text-xl font-light text-white transition-opacity hover:opacity-70"
                            style={{ letterSpacing: "-0.05em" }}
                        >
                            <span className="font-light mr-4 text-3xl text-white/50 tracking-normal">{"["}</span>
                            Contact Us
                            <span className="font-light ml-4 text-3xl text-white/50 tracking-normal">{"]"}</span>
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
