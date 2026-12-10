"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";
import { FinalCta } from "@/components/FinalCta";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { CircleScrollReveal } from "@/components/ui/circle-scroll-reveal";
import TestimonialMarquee, { type Review } from "@/components/ui/marquee-01";

// ── Data ─────────────────────────────────────────────────────────────────────
const testimonials: Review[] = [
  {
    quote:
      "I've tried your project above and its really cool, the result as an expert voice and human voice are both giving a great result.",
    name: "Andi F",
    role: "Full-Stack Developer",
    location: "Singapore",
  },
  {
    quote:
      "Finally a tool that gets it. I went from blank page anxiety to posting in under 3 minutes.",
    name: "Priya M.",
    role: "Product Designer",
    location: "India",
  },
  {
    quote:
      "The Relatable post type is scary good. It sounds exactly like how I talk. My last post got 3x my usual engagement.",
    name: "James T.",
    role: "Indie Founder",
    location: "Australia",
  },
];


// ─────────────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />

      <main className="flex-1">
        <CircleScrollReveal>

        <HeroSection />

        <HowItWorks />

        <Features />

        {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
        <section id="testimonials" className="bg-section scroll-mt-20 py-24 lg:py-28">
          <div className="mx-auto max-w-[880px] px-4 text-center sm:px-6">
            <p className="text-[15px] font-semibold text-[#3B5BA9]">From early users</p>
            <h2 className="font-display mt-3 text-balance text-[clamp(2.1rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#1A1B21]">
              In their own words
            </h2>
          </div>
          <div className="mt-14">
            <TestimonialMarquee reviews={testimonials} />
          </div>
        </section>

        <Faq />

        <FinalCta />
        </CircleScrollReveal>

      </main>

      <Footer />
    </div>
  );
}
