export default function Hero() {
    return (
        <section id="hero" className="relative flex flex-col w-full min-h-screen text-[#111] overflow-hidden">
            {/* Full Background Image spanning entire section */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('/images/hero-bg.jpg')",
                    backgroundPosition: "center bottom",
                }}
            >
                {/* Subtle overlay to ensure text contrast without destroying the natural image colors */}
                <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Navbar overlap spacer */}
            <div className="h-[72px] w-full shrink-0" />

            {/* Top Half: Grid container */}
            <div className="relative z-10 flex flex-col w-full flex-1 justify-center pt-0 md:pt-[4vh] pb-4 md:pb-[4vh]">

                {/* Horizontal Divider Line TOP */}
                <div className="w-full h-[1px] bg-white opacity-30 lg:opacity-20 block"></div>

                <div className="w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row relative">
                    {/* Desktop Vertical Divider Line */}
                    <div className="absolute left-[60%] top-0 bottom-0 w-[1px] bg-white/20 hidden lg:block"></div>

                    {/* Mobile Outer Vertical Divider Lines */}
                    <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-white opacity-30 lg:opacity-20 block lg:hidden"></div>
                    <div className="absolute right-6 top-0 bottom-0 w-[1px] bg-white opacity-30 lg:opacity-20 block lg:hidden"></div>

                    {/* Orange Intersections */}
                    <div className="absolute left-[60%] -top-[1px] w-1.5 h-1.5 bg-[#E65C00] -translate-x-[2px] hidden lg:block"></div>
                    <div className="absolute left-[60%] -bottom-[1px] w-1.5 h-1.5 bg-[#E65C00] -translate-x-[2px] hidden lg:block"></div>

                    {/* Left Column (Heading - Fluidly scales size to perfectly fit inside vertical lines without breaking) */}
                    <div className="flex w-full lg:w-[60%] items-start px-10 lg:px-12 py-8 lg:py-16 overflow-hidden">
                        <h1 className="text-[clamp(2.5rem,11.5vw,4rem)] leading-[0.9] sm:text-[4.5rem] md:text-6xl lg:text-[6rem] xl:text-[7.5rem] font-light lg:leading-[0.85] text-white break-normal" style={{ letterSpacing: "-0.08em" }}>
                            Engineering<br />Excellence
                        </h1>
                    </div>

                    {/* Mobile Center Horizontal Divider Line */}
                    <div className="w-full h-[1px] bg-white opacity-30 lg:opacity-20 block lg:hidden object-bottom"></div>

                    {/* Right Column (Text - vertically centered, matching padding) */}
                    <div className="flex flex-col w-full lg:w-[40%] justify-center items-start px-10 lg:px-12 py-8 lg:py-16">
                        <p
                            className="text-[19px] sm:text-[21px] md:text-lg lg:text-[18px] xl:text-[20px] leading-[1.3] font-light text-white"
                            style={{ letterSpacing: "-0.08em" }}
                        >
                            High-performance engineering solutions that can be used for the production of civic, commercial, heavy-duty machinery, and renewable infrastructure.
                        </p>

                        {/* Downward Arrow Icon Textual/SVG */}
                        <div className="mt-8 md:mt-12 flex items-center font-light text-white" style={{ letterSpacing: "-0.08em" }}>
                            <span className="text-2xl tracking-normal mr-3">[</span>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M7 7l10 10M17 7v10H7" />
                            </svg>
                            <span className="text-2xl tracking-normal ml-3">]</span>
                        </div>
                    </div>
                </div>

                {/* Horizontal Divider Line BOTTOM */}
                <div className="w-full h-[1px] bg-white opacity-30 lg:opacity-20 block"></div>
            </div>

            {/* Bottom area: Explore Services CTA */}
            <div className="relative z-10 w-full pb-6 pt-4 px-8 lg:px-12 flex justify-start items-center shrink-0">
                <a
                    href="#services"
                    className="group flex items-center gap-4 text-sm font-light text-white transition-opacity hover:opacity-70"
                    style={{ letterSpacing: "-0.08em" }}
                >
                    <span className="text-xl font-light text-white opacity-80 transition-opacity group-hover:opacity-100 tracking-normal">
                        [
                    </span>
                    Explore Services
                    <span className="text-xl font-light text-white opacity-80 transition-opacity group-hover:opacity-100 tracking-normal">
                        ]
                    </span>
                </a>
            </div>
        </section>
    );
}
