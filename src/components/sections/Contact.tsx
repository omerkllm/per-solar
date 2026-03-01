"use client";

import { CONTACT_CHANNELS, SOCIAL_LINKS } from "@/lib/constants";
import AnimatedEntry from "@/components/ui/AnimatedEntry";

export default function Contact() {
    const emailChannel = CONTACT_CHANNELS.find((c) => c.type === "email");
    const phoneChannel = CONTACT_CHANNELS.find((c) => c.type === "phone");
    const addressChannel = CONTACT_CHANNELS.find((c) => c.type === "address");

    return (
        <section id="contact" className="relative w-full bg-[#0A1118] text-white overflow-hidden py-16 md:py-24 border-t border-white/10 flex items-center min-h-[50vh]">
            <div className="mx-auto w-full max-w-[1700px] px-6 md:px-12 lg:px-16 flex flex-col lg:flex-row gap-12 lg:gap-24">

                {/* Left Side: Typography & Socials */}
                <div className="w-full lg:w-[50%] flex flex-col justify-between">
                    <AnimatedEntry>
                        <span className="mb-6 inline-block text-[10px] font-semibold uppercase tracking-widest text-[#9B9EA1]">
                            Get In Touch
                        </span>
                        <h2
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[0.9] font-normal text-white mb-6"
                            style={{ letterSpacing: "-0.08em" }}
                        >
                            Contact Us.
                        </h2>
                        <p className="text-base sm:text-lg lg:text-xl font-extralight text-[#9B9EA1] leading-[1.8] max-w-[450px]" style={{ letterSpacing: "-0.08em" }}>
                            Ready to elevate your engineering capabilities? Reach out to our experts for tailored solutions that meet your specific requirements.
                        </p>
                    </AnimatedEntry>

                    {/* Social Links */}
                    <AnimatedEntry delay={100} className="mt-12 lg:mt-24">
                        <h3 className="mb-6 text-[11px] font-semibold uppercase tracking-widest text-[#9B9EA1]">
                            Follow our Journey
                        </h3>
                        <div className="flex gap-4">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.platform}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Follow us on ${social.platform}`}
                                    className="flex h-12 w-12 items-center justify-center bg-[#0F161E] border border-white/5 text-white/50 transition-colors hover:bg-white hover:text-black hover:border-white"
                                >
                                    {social.icon === "instagram" && (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                    )}
                                    {social.icon === "linkedin" && (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                                    )}
                                    {social.icon === "facebook" && (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                                    )}
                                </a>
                            ))}
                        </div>
                    </AnimatedEntry>
                </div>

                {/* Right Side: Contact Cards */}
                <div className="w-full lg:w-[50%] flex flex-col gap-4 lg:pl-12 xl:pl-20 border-t lg:border-t-0 lg:border-l border-white/10 pt-10 lg:pt-0">
                    <AnimatedEntry delay={150}>
                        {/* Email */}
                        {emailChannel && (
                            <a href={emailChannel.href} className="group flex flex-col justify-center min-h-[120px] bg-[#0F161E] border border-white/5 p-8 transition-colors hover:bg-white hover:border-white">
                                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#9B9EA1] group-hover:text-black/50 mb-2 transition-colors">{emailChannel.label}</span>
                                <span className="text-xl sm:text-2xl font-light text-white group-hover:text-black transition-colors" style={{ letterSpacing: "-0.04em" }}>{emailChannel.value}</span>
                            </a>
                        )}

                        {/* Phone */}
                        {phoneChannel && (
                            <a href={phoneChannel.href} className="group flex flex-col justify-center min-h-[120px] bg-[#0F161E] border border-white/5 p-8 mt-4 transition-colors hover:bg-white hover:border-white">
                                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#9B9EA1] group-hover:text-black/50 mb-2 transition-colors">{phoneChannel.label}</span>
                                <span className="text-xl sm:text-2xl font-light text-white group-hover:text-black transition-colors" style={{ letterSpacing: "-0.04em" }}>{phoneChannel.value}</span>
                            </a>
                        )}

                        {/* Address */}
                        {addressChannel && (
                            <div className="flex flex-col justify-center min-h-[120px] bg-[#0F161E] border border-white/5 p-8 mt-4">
                                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#9B9EA1] mb-2">{addressChannel.label}</span>
                                <span className="text-base sm:text-lg font-light text-[#9B9EA1] leading-relaxed max-w-[80%]" style={{ letterSpacing: "-0.04em" }}>{addressChannel.value}</span>
                            </div>
                        )}
                    </AnimatedEntry>
                </div>

            </div>
        </section>
    );
}
