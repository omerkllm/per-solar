/**
 * PER Landing Page — Main Page
 * T013: Base page with placeholder, will be expanded in later phases
 */

import { COMPANY } from "@/lib/constants";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero placeholder — Phase 2 will replace this */}
      <section
        id="hero"
        className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <h1 className="mb-4 text-5xl font-bold tracking-tight text-text-primary md:text-7xl">
          {COMPANY.name}
        </h1>
        <p className="mb-2 text-xl font-medium text-accent md:text-2xl">
          {COMPANY.tagline}
        </p>
        <p className="max-w-2xl text-lg text-text-secondary">
          {COMPANY.valueProposition}
        </p>
        <a
          href="#contact"
          className="mt-8 inline-flex items-center rounded-lg bg-accent px-8 py-3 text-base font-semibold text-bg-primary transition-colors hover:bg-accent-hover"
        >
          Get a Free Consultation
        </a>
      </section>
    </main>
  );
}
