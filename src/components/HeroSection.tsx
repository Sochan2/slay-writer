"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { ArrowRight, Play } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import DropText from "@/components/ui/drop-text";

// Classic Indigo (light): primary #3B5BA9, primary-container #DBE1FF / #1F428F,
// light primary #8FA6EB / #B4C5FF, tertiary #4FD8EB / #006874,
// surface #FAF8FF, ink #1A1B21 / #45464F / #585E71.
// Layout follows the split-hero reference: text left, a big circle on the right with
// the product in it and glass cards floating around it, dots scattered over the page.

const EASE = [0.22, 1, 0.36, 1] as const;

function rise(delay: number) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  };
}

function pop(delay: number) {
  return {
    initial: { opacity: 0, y: 16, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.7, ease: EASE, delay },
  };
}

// Scattered dots, in palette colours: [left %, top %, size px, colour]
const DOTS: [number, number, number, string][] = [
  [3, 18, 8, "#4FD8EB"],
  [11, 12, 12, "#3B5BA9"],
  [24, 16, 7, "#8FA6EB"],
  [31, 9, 6, "#1F428F"],
  [6, 46, 6, "#8FA6EB"],
  [16, 80, 10, "#4FD8EB"],
  [9, 90, 6, "#3B5BA9"],
  [36, 84, 8, "#1F428F"],
  [47, 22, 6, "#4FD8EB"],
  [52, 6, 10, "#8FA6EB"],
  [95, 14, 8, "#3B5BA9"],
  [97, 62, 6, "#4FD8EB"],
];

export function HeroSection() {
  const dotsRef = useRef<HTMLDivElement>(null);

  // The dots fall from above the hero and bounce to rest, in a random order.
  useEffect(() => {
    const dots = dotsRef.current?.children;
    if (!dots) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        dots,
        { y: () => -window.innerHeight * 1.1, opacity: 1 },
        {
          y: 0,
          duration: () => gsap.utils.random(1.1, 1.6),
          ease: "bounce.out",
          delay: 0.15,
          stagger: { each: 0.06, from: "random" },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* The hero starts at the very top: the glass nav floats over its light beams. */}
      <section className="relative isolate overflow-hidden bg-[#FAF8FF]">
        {/* Light beams */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="hero-glow" />
          <div className="hero-beam hero-beam--l1" />
          <div className="hero-beam hero-beam--l2" />
          <div className="hero-beam hero-beam--l3" />
          <div className="hero-beam hero-beam--r1" />
          <div className="hero-beam hero-beam--r2" />
          <div className="hero-beam hero-beam--r3" />
        </div>

        {/* Scattered dots */}
        <div ref={dotsRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          {DOTS.map(([x, y, s, c], i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, backgroundColor: c }}
            />
          ))}
        </div>

        <div className="mx-auto grid min-h-[100svh] max-w-[1280px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 pb-16 pt-[110px] sm:px-8 sm:pt-[130px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8 lg:pb-12">
          {/* ── Left: copy ─────────────────────────────────────────────── */}
          <div className="min-w-0">
            <DropText
              inline
              as="h1"
              text="You bring the story. We shape the post."
              highlight={["story", "post"]}
              highlightClassName="text-[#3B5BA9]"
              splitBy="characters"
              staggerFrom="left"
              yOffset={-90}
              blur={6}
              duration={0.7}
              stagger={0.025}
              delay={0.15}
              ease="back.out(1.7)"
              className="font-display max-w-[12ch] text-[clamp(2.75rem,5.6vw,5rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#1A1B21]"
            />

            <motion.p {...rise(0.15)} className="mt-7 max-w-[40ch] text-[17px] leading-[1.7] text-[#585E71]">
              Answer four questions about something that happened to you. Get an Authority draft and a Relatable
              draft for LinkedIn, ready to paste.
            </motion.p>

            <motion.div {...rise(0.25)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/generate"
                className="liquid-button group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-base font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B5BA9]"
              >
                Write my first post
                <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#how-it-works"
                className="rounded-md text-base font-medium text-[#3B5BA9] underline-offset-4 transition-colors hover:text-[#1F428F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B5BA9]"
              >
                See how it works
              </a>
            </motion.div>

            <motion.p {...rise(0.32)} className="mt-6 text-sm text-[#585E71]">
              Free for 10 posts a month
            </motion.p>
          </div>

          {/* ── Right: indigo sky circle, product inside, glass cards around ── */}
          <div className="relative mx-auto aspect-square w-full max-w-[600px] min-w-0">
            {/* The circle: the hero's aurora sky, cut round */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: EASE, delay: 0.1 }}
              className="absolute inset-[6%] overflow-hidden rounded-full"
            >
              <AuroraBackground
                showRadialGradient={false}
                auroraClassName="mix-blend-overlay opacity-80"
                className="hero-sky h-full w-full rounded-full"
              >
                <div aria-hidden="true" className="hero-clouds" />
                <div aria-hidden="true" className="hero-sky-dots" />
              </AuroraBackground>
            </motion.div>

            {/* The person: a cut-out standing in front of the circle. The wrapper spans
                the circle's width and runs from above the circle (-4%) down to its bottom
                edge (94%), so her head can rise past the top. The mask keeps everything
                above the circle's centre and, below it, only what sits inside the circle,
                so the cropped legs follow the circle's curve instead of a hard edge.
                Centre sits at (50 + 4) / 98 = 55.1% of the wrapper's height. */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.2 }}
              className="absolute inset-x-[6%] bottom-[6%] top-[-4%] z-10"
              style={{
                maskImage:
                  "linear-gradient(#000 55.1%, transparent 55.1%), radial-gradient(circle closest-side at 50% 55.1%, #000 99.5%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(#000 55.1%, transparent 55.1%), radial-gradient(circle closest-side at 50% 55.1%, #000 99.5%, transparent 100%)",
              }}
            >
              <Image
                src="/hero-person.png"
                alt="Woman in a striped sweater holding a coffee cup"
                fill
                priority
                sizes="(min-width: 1024px) 380px, 60vw"
                className="object-contain object-bottom drop-shadow-[0_24px_40px_rgba(31,66,143,0.25)]"
              />
            </motion.div>

            {/* Dashed "see how it works" ring, like the reference's demo video link */}
            <motion.a
              {...pop(0.5)}
              href="#how-it-works"
              className="absolute left-[-2%] top-[4%] z-20 hidden h-[24%] w-[24%] items-center justify-center rounded-full border-[1.5px] border-dashed border-[#3B5BA9]/45 text-sm font-medium text-[#3B5BA9] transition-colors hover:border-[#3B5BA9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B5BA9] sm:flex"
            >
              <span className="flex items-center gap-1.5">
                How it works
                <Play size={14} fill="currentColor" aria-hidden="true" />
              </span>
            </motion.a>

            {/* Stat badge, top right */}
            <motion.div
              {...pop(0.6)}
              aria-hidden="true"
              className="liquid-pill absolute right-[-1%] top-[10%] z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#3B5BA9] ring-4 ring-[#DBE1FF]" />
              <span className="font-display text-2xl font-extrabold leading-none text-[#1F428F]">2</span>
              <span className="text-[11px] leading-tight text-[#45464F]">
                drafts per
                <br />
                story
              </span>
            </motion.div>

            {/* Draft card, bottom left */}
            <motion.div
              {...pop(0.7)}
              aria-hidden="true"
              className="liquid-pill absolute bottom-[10%] flex flex-col left-[-2%] z-20 w-[34%] min-w-[140px] h-[16em] rounded-2xl p-3 sm:p-3.5"
            >
              <div className="flex items-center gap-2">
                <span className="liquid-orb liquid-orb--xs shrink-0" />
                <p className="font-display text-[13px] font-bold leading-tight text-[#1A1B21]">Authority draft</p>
              </div>
              <div className="flex flex-col mt-2.5 justify-center rounded-xl h-full bg-white px-3 py-2 text-center shadow-[0_1px_2px_rgba(31,66,143,0.08)]">
                <p className="text-[11px] text-[#585E71]">Ready in</p>
                <p className="font-display text-xl font-extrabold text-[#3B5BA9]">3 min</p>
              </div>
            </motion.div>          

            {/* Product mockup: the two generated drafts, bottom right over the circle */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
              className="liquid-frame absolute bottom-[3%] right-[-4%] z-20 w-[58%] min-w-[200px] rounded-2xl p-1.5"
            >
              <Image
                src="/mockup-card.png"
                alt="Slay Writer results: an Authority post and a Relatable post side by side"
                width={1506}
                height={646}
                sizes="(min-width: 1024px) 350px, 55vw"
                className="h-auto w-full rounded-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
