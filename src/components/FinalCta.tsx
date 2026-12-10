"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Velaris from "@/components/ui/velaris";

const EASE = [0.22, 1, 0.36, 1] as const;

// Classic Indigo, the same deep set as the How it works cards:
// dark surface #121318, primary-container (dark) #1F428F, primary #3B5BA9,
// in-between blue #8FA6EB and tertiary (dark) #4FD8EB for the bright streaks.
const GRADIENT = {
  bg: "#121318",
  colors: ["#1F428F", "#3B5BA9", "#8FA6EB", "#4FD8EB"],
};

export function FinalCta() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-section px-4 py-24 sm:px-6 lg:px-[5%] lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] items-center gap-10 rounded-[32px] border border-[#3B5BA9]/10 bg-white p-6 shadow-[0_40px_80px_-50px_rgba(31,66,143,0.45)] sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:p-16"
        >
          <div className="min-w-0">
            <p className="text-[15px] font-semibold text-[#3B5BA9]">Get started</p>
            <h2 className="font-display mt-3 max-w-[14ch] text-balance text-[clamp(2.1rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#1A1B21]">
              Your next post is three minutes away
            </h2>
            <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-[#45464F]">
              Think of something that happened at work this month. That's enough to start.
            </p>
            <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.65] text-[#585E71]">
              Answer four questions about it and you'll get an Authority draft and a Relatable draft, ready to copy.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#how-it-works"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#757780]/30 bg-white px-7 py-3 text-base font-medium text-[#1A1B21] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#3B5BA9]/40 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B5BA9]"
              >
                See how it works
              </a>
              <Link
                href="/generate"
                className="indigo-button group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B5BA9]"
              >
                Start writing free
                <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <p className="mt-5 text-sm text-[#585E71]">Free for 10 posts a month. No card needed.</p>
          </div>

          <Velaris
            bg={GRADIENT.bg}
            colors={GRADIENT.colors}
            speed={2}
            grain={0.3}
            height="auto"
            className="min-w-0 rounded-[20px] bg-[#121318] shadow-[0_30px_60px_-35px_rgba(31,66,143,0.6)]"
          >
            <div className="flex aspect-[20/21] w-full items-center justify-center p-6 sm:aspect-[5/4] lg:aspect-[20/21]">
              <span className="glass-chip flex items-center gap-2.5 rounded-xl px-5 py-3 text-lg font-medium text-white">
                <span className="liquid-orb liquid-orb--xs shrink-0" aria-hidden="true" />
                SLAY Writer
              </span>
            </div>
          </Velaris>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
