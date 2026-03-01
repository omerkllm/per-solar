import { SERVICES, INDUSTRIES, VALUES, SOCIAL_LINKS, CONTACT_CHANNELS, COMPANY } from "@/lib/constants";
import Image from "next/image";

function SocialIcon({ platform }: { platform: string }) {
    switch (platform.toLowerCase()) {
        case "instagram":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
            );
        case "linkedin":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            );
        case "facebook":
            return (
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
            );
        default:
            return null;
    }
}

export default function Footer() {
    return (
        <footer id="contact" className="bg-[#0A1118] border-t border-white/5 relative z-10 w-full text-white" aria-label="Site footer" style={{ letterSpacing: "-0.05em" }}>
            <div className="mx-auto max-w-[1700px] px-6 py-12 md:px-12 lg:px-16 flex flex-col lg:flex-row gap-12 justify-between">

                {/* Left Area: Brand & Contact Buttons */}
                <div className="w-full lg:w-[240px] flex flex-col shrink-0">
                    <a href="#hero" className="mb-8 block">
                        <Image src="/images/photon-logo-white.png" alt="PER Logo" width={160} height={40} className="h-10 w-auto object-contain" />
                    </a>

                    <p className="text-[12px] text-white/50 mb-1">© {new Date().getFullYear()} {COMPANY.name}.</p>
                    <p className="text-[12px] text-white/50 mb-6">All rights reserved.</p>

                    <div className="w-full h-[1px] bg-white/10 mb-6" />
                    <p className="text-[12px] text-white/90 mb-6 font-light">Lahore • Islamabad • Karachi</p>
                    <div className="w-full h-[1px] bg-white/10 mb-6" />

                    {/* Capsule Style Connections (Icon Only) */}
                    <div className="flex flex-col gap-2.5">
                        {CONTACT_CHANNELS.map(c => (
                            <a
                                key={c.label}
                                href={c.href}
                                aria-label={c.label}
                                className="w-full h-11 flex items-center justify-center rounded-[20px] border border-white/10 text-white/70 hover:bg-white hover:border-white hover:text-[#0A1118] transition-colors"
                            >
                                {c.type === "email" && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>}
                                {c.type === "phone" && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>}
                                {c.type === "address" && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>}
                            </a>
                        ))}
                        {SOCIAL_LINKS.map(s => (
                            <a
                                key={s.platform}
                                href={s.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={s.platform}
                                className="w-full h-11 flex items-center justify-center rounded-[20px] border border-white/10 text-white/70 hover:bg-white hover:border-white hover:text-[#0A1118] transition-colors"
                            >
                                <SocialIcon platform={s.platform} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Right Area: Dense Link Grids */}
                <div className="flex-grow grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 pt-2 lg:pt-0">
                    {/* Column 1: Services */}
                    <div className="flex flex-col">
                        <h4 className="text-[10px] font-semibold tracking-widest uppercase text-white/30 mb-5">Offerings</h4>
                        <ul className="flex flex-col gap-3">
                            {SERVICES.map(s => (
                                <li key={s.id}>
                                    <a href="#services" className="text-[13px] font-light text-white/60 hover:text-white transition-colors">{s.title.replace(" Solutions", "")}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Industries */}
                    <div className="flex flex-col">
                        <h4 className="text-[10px] font-semibold tracking-widest uppercase text-white/30 mb-5">Industries</h4>
                        <ul className="flex flex-col gap-3">
                            {INDUSTRIES.map(i => (
                                <li key={i.id}>
                                    <a href="#industries" className="text-[13px] font-light text-white/60 hover:text-white transition-colors">{i.title}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Why Us */}
                    <div className="flex flex-col">
                        <h4 className="text-[10px] font-semibold tracking-widest uppercase text-white/30 mb-5">Capabilities</h4>
                        <ul className="flex flex-col gap-3">
                            {VALUES.map(v => (
                                <li key={v.id}>
                                    <a href="#why-choose-us" className="text-[13px] font-light text-white/60 hover:text-white transition-colors">{v.title}</a>
                                </li>
                            ))}
                            <li><a href="#about" className="text-[13px] font-light text-white/60 hover:text-white transition-colors">Mission & Vision</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Documents/Quick Links */}
                    <div className="flex flex-col">
                        <h4 className="text-[10px] font-semibold tracking-widest uppercase text-white/30 mb-5">Documents</h4>
                        <ul className="flex flex-col gap-3">
                            <li><a href="#hero" className="text-[13px] font-light text-white/60 hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#hero" className="text-[13px] font-light text-white/60 hover:text-white transition-colors">Terms of Use</a></li>
                            <li><a href="#hero" className="text-[13px] font-light text-white/60 hover:text-white transition-colors">Sustainability Review</a></li>
                            <li><a href="#hero" className="text-[13px] font-light text-white/60 hover:text-white transition-colors">Client Portal</a></li>
                        </ul>
                    </div>
                </div>

            </div>
        </footer>
    );
}
