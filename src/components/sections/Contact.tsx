/**
 * Contact Section
 * T033 [US5]: #contact, H2 "Contact Us", email, phone, physical address, social links
 * Per FR-005, FR-006, FR-029
 */

import { CONTACT_CHANNELS, SOCIAL_LINKS } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedEntry from "@/components/ui/AnimatedEntry";

export default function Contact() {
    const emailChannel = CONTACT_CHANNELS.find((c) => c.type === "email");
    const phoneChannel = CONTACT_CHANNELS.find((c) => c.type === "phone");
    const addressChannel = CONTACT_CHANNELS.find((c) => c.type === "address");

    return (
        <SectionWrapper id="contact" variant="surface">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                {/* Left Column: Heading and Description */}
                <AnimatedEntry>
                    <div className="flex h-full flex-col justify-center">
                        <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-text-secondary">
                            Get In Touch
                        </span>
                        <h2 className="mb-6 text-4xl font-extrabold tracking-tighter text-text-primary md:text-5xl">
                            Contact Us
                        </h2>
                        <p className="mb-10 text-lg leading-relaxed text-text-secondary">
                            Ready to elevate your engineering capabilities? Reach out to our
                            experts for tailored solutions that meet your specific requirements.
                        </p>

                        {/* Social Links */}
                        <div className="mt-auto">
                            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
                                Connect With Us
                            </h3>
                            <div className="flex gap-4">
                                {SOCIAL_LINKS.map((social) => (
                                    <a
                                        key={social.platform}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Follow us on ${social.platform}`}
                                        className="flex h-12 w-12 items-center justify-center rounded-none border border-white/10 bg-transparent text-text-secondary transition-colors hover:border-white/30 hover:bg-white/5 hover:text-text-primary"
                                    >
                                        {social.icon === "instagram" && (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                        )}
                                        {social.icon === "linkedin" && (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                                        )}
                                        {social.icon === "facebook" && (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                                        )}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </AnimatedEntry>

                {/* Right Column: Contact Details Cards */}
                <AnimatedEntry delay={100}>
                    <div className="grid gap-4 sm:grid-cols-1">
                        {/* Email */}
                        {emailChannel && (
                            <a
                                href={emailChannel.href}
                                className="group flex items-start gap-5 rounded-none border border-white/5 bg-transparent p-6 transition-colors hover:border-white/20 hover:bg-white/5"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none bg-white/5 text-xl text-text-primary transition-colors group-hover:bg-white/10">
                                    {emailChannel.icon}
                                </div>
                                <div className="mt-1">
                                    <h3 className="text-lg font-bold tracking-tight text-text-primary">{emailChannel.label}</h3>
                                    <p className="mt-1 text-sm text-text-secondary">{emailChannel.value}</p>
                                </div>
                            </a>
                        )}

                        {/* Phone */}
                        {phoneChannel && (
                            <a
                                href={phoneChannel.href}
                                className="group flex items-start gap-5 rounded-none border border-white/5 bg-transparent p-6 transition-colors hover:border-white/20 hover:bg-white/5"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none bg-white/5 text-xl text-text-primary transition-colors group-hover:bg-white/10">
                                    {phoneChannel.icon}
                                </div>
                                <div className="mt-1">
                                    <h3 className="text-lg font-bold tracking-tight text-text-primary">{phoneChannel.label}</h3>
                                    <p className="mt-1 text-sm text-text-secondary">{phoneChannel.value}</p>
                                </div>
                            </a>
                        )}

                        {/* Address */}
                        {addressChannel && (
                            <div className="flex items-start gap-5 rounded-none border border-white/5 bg-transparent p-6">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none bg-white/5 text-xl text-text-primary">
                                    {addressChannel.icon}
                                </div>
                                <div className="mt-1">
                                    <h3 className="text-lg font-bold tracking-tight text-text-primary">Headquarters</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                                        {addressChannel.value}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </AnimatedEntry>
            </div>
        </SectionWrapper>
    );
}
