/**
 * PER Landing Page — Main Page
 * T018 [US1]: Hero integrated as first section
 * T026 [US2]: Services integrated as second section
 * T030 [US3, US4]: WhyUs and Industries integrated
 * T034 [US5]: About and Contact integrated
 */

import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import WhyUs from "@/components/sections/WhyUs";
import Industries from "@/components/sections/Industries";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <WhyUs />
      <Industries />
      <About />
      <Contact />
    </>
  );
}
