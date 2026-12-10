"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import {
  Award,
  BookOpen,
  ChevronsRight,
  Copy,
  Heart,
  Lightbulb,
  MessageSquareQuote,
  Send,
  Users,
  type LucideIcon,
} from "lucide-react";

// Classic Indigo: primary #3B5BA9, primary-container #DBE1FF / #1F428F,
// tertiary #006874, surface #FAF8FF, text #1A1B21 / #45464F.

const EASE = [0.22, 1, 0.36, 1] as const;

// Hub diagram, drawn in a 600 x 520 box. Nodes and paths share these coordinates;
// nodes are placed in % so the whole diagram scales with its container.
const W = 600;
const H = 520;

type Node = { x: number; y: number; Icon: LucideIcon; label: string; out?: boolean; path: string };

// Left: the four answers you give. Right: what you get back.
const NODES: Node[] = [
  { x: 190, y: 80, Icon: Lightbulb, label: "Topic", path: "M190 114 V140 Q190 150 200 150 H260 Q270 150 270 160 V205" },
  { x: 70, y: 200, Icon: BookOpen, label: "Personal experience", path: "M104 200 H180 Q190 200 190 210 V230 Q190 240 200 240 H245" },
  { x: 110, y: 330, Icon: MessageSquareQuote, label: "Main message", path: "M144 330 H180 Q190 330 190 320 V290 Q190 280 200 280 H245" },
  { x: 190, y: 440, Icon: Users, label: "Target audience", path: "M190 406 V380 Q190 370 200 370 H260 Q270 370 270 360 V315" },
  { x: 340, y: 70, Icon: Award, label: "Authority post", out: true, path: "M340 104 V205" },
  { x: 530, y: 200, Icon: Heart, label: "Relatable post", out: true, path: "M496 200 H420 Q410 200 410 210 V230 Q410 240 400 240 H355" },
  { x: 495, y: 330, Icon: Copy, label: "One-click copy", out: true, path: "M461 330 H420 Q410 330 410 320 V290 Q410 280 400 280 H355" },
  { x: 340, y: 450, Icon: Send, label: "Paste to LinkedIn", out: true, path: "M340 416 V315" },
];

// Faint guide lines running off the edges, like the reference.
const GUIDES = ["M0 200 H36", "M564 200 H600", "M340 0 V36", "M340 484 V520", "M0 330 H76", "M529 330 H600"];

// Faded glass tiles in the background: x, y, w, h in the same 600 x 520 box.
const TILES = [
  [20, 10, 110, 100],
  [460, 60, 50, 50],
  [70, 450, 50, 50],
  [440, 440, 130, 60],
] as const;

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

function Hub() {
  return (
    <div className="relative mx-auto aspect-[600/520] w-full max-w-[600px]" aria-hidden="true">
      <div className="hub-dots" />

      {TILES.map(([x, y, w, h], i) => (
        <span
          key={i}
          className="hub-tile absolute rounded-[18%]"
          style={{ left: pct(x, W), top: pct(y, H), width: pct(w, W), height: pct(h, H) }}
        />
      ))}

      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible">
        {GUIDES.map((d) => (
          <path key={d} d={d} className="hub-line hub-line--faint" />
        ))}
        {NODES.map((n) => (
          <path key={n.label} d={n.path} className="hub-line" />
        ))}
        {NODES.map((n, i) => (
          <path
            key={`p-${n.label}`}
            d={n.path}
            pathLength={100}
            className={n.out ? "hub-pulse hub-pulse--out" : "hub-pulse"}
            style={{ animationDelay: `${(n.out ? 1.6 : 0) + (i % 4) * 0.35}s` }}
          />
        ))}
      </svg>

      {NODES.map(({ x, y, Icon, label, out }) => (
        <span
          key={label}
          title={label}
          className="hub-node absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
          style={{ left: pct(x, W), top: pct(y, H), width: pct(68, W), aspectRatio: "1" }}
        >
          <Icon className={`h-[38%] w-[38%] ${out ? "text-[#006874]" : "text-[#3B5BA9]"}`} strokeWidth={1.9} />
        </span>
      ))}

      {/* Centre mark */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: "50%", top: "50%", width: pct(130, W), aspectRatio: "1" }}
      >
        <div className="hub-glow absolute -inset-[70%] rounded-full" />
        <div className="hub-core-back absolute inset-0 -translate-x-[14%] -translate-y-[10%] -rotate-[8deg] rounded-[30%]" />
        <div className="hub-core-front absolute inset-0 grid place-items-center rounded-[28%]">
          <svg viewBox="0 0 12 12" className="h-[42%] w-[42%]" fill="none">
            <path d="M2 3h8M2 6h5M2 9h3" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="features" className="bg-section-alt scroll-mt-20 overflow-hidden px-4 py-24 sm:px-6 lg:px-[5%] lg:py-28">
        <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="min-w-0"
          >
            <Hub />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="min-w-0"
          >
            <p className="text-[15px] font-semibold text-[#3B5BA9]">Features</p>
            <h2 className="font-display mt-3 max-w-[15ch] text-balance text-[clamp(2.1rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#1A1B21]">
              Same story, two ways to tell it
            </h2>

            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-[#45464F]">
              Some days you want to sound like the person who figured it out. Other days you want to admit it was
              messy. You get both drafts and pick one.
            </p>

            <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.65] text-[#585E71]">
              The Authority draft uses your expert voice. The Relatable draft sounds like you talking to a friend.
              Both open with a hook, give the lesson, tell the story and end on a question people want to answer.
              Copy the one you like and paste it into LinkedIn.
            </p>

            <Link
              href="/generate"
              className="indigo-button group mt-9 inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3.5 text-base font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B5BA9]"
            >
              Start writing free
              <ChevronsRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
