"use client";

import Link from "next/link";
import { ArrowRight, Copy } from "lucide-react";
import { ChromeArcs } from "@/components/ui/chrome-arcs";

// Classic Indigo. Light tokens for the page, dark-mode tokens for the glowing cards:
// primary #3B5BA9 / #B4C5FF, primary-container #DBE1FF / #1F428F,
// tertiary #006874 / #4FD8EB, surface #FAF8FF / #121318.

type Scene = {
  /** Rotation and zoom of the blurred arcs, so each card shows a different part of the light. */
  rotate: number;
  scale: number;
  rings: number;
  speed: number;
  /** Palette hues laid over the arcs with a color blend: keeps their light and shade, changes the hue. */
  hue: string;
  /** Indigo light laid over the arcs with a screen blend, lifting the blacks into the palette. */
  glow: string;
};

const SCENES: Scene[] = [
  {
    rotate: 0,
    scale: 1.1,
    rings: 0.8,
    speed: 0.6,
    hue: "linear-gradient(135deg, #1F428F 0%, #3B5BA9 40%, #4FD8EB 100%)",
    glow:
      "radial-gradient(70% 60% at 85% 10%, rgba(143,166,235,0.75), transparent 70%), radial-gradient(60% 50% at 15% 95%, rgba(59,91,169,0.6), transparent 70%)",
  },
  {
    rotate: 90,
    scale: 1.25,
    rings: 1.1,
    speed: 0.5,
    hue: "linear-gradient(180deg, #4FD8EB 0%, #3B5BA9 55%, #1F428F 100%)",
    glow:
      "radial-gradient(90% 55% at 50% 0%, rgba(180,197,255,0.7), transparent 70%), radial-gradient(50% 60% at 0% 90%, rgba(31,66,143,0.7), transparent 70%)",
  },
  {
    rotate: 180,
    scale: 1.15,
    rings: 0.7,
    speed: 0.7,
    hue: "linear-gradient(90deg, #1F428F 0%, #4FD8EB 45%, #3B5BA9 70%, #1F428F 100%)",
    glow:
      "radial-gradient(30% 80% at 45% 45%, rgba(180,197,255,0.6), transparent 70%), radial-gradient(70% 60% at 0% 50%, rgba(59,91,169,0.65), transparent 70%)",
  },
];

/** A card ground: Chrome Arcs, tinted and blurred into soft flowing light. */
function Ground({ scene }: { scene: Scene }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className="absolute -inset-16"
        style={{ filter: "blur(22px) contrast(1.15)", transform: `rotate(${scene.rotate}deg) scale(${scene.scale})` }}
      >
        <ChromeArcs
          tint={["#B4C5FF", "#4FD8EB"]}
          intensity={1.35}
          rings={scene.rings}
          speed={scene.speed}
          interactive={false}
        />
      </div>
      <div className="absolute inset-0 mix-blend-color" style={{ background: scene.hue }} />
      <div className="absolute inset-0 mix-blend-screen" style={{ background: scene.glow }} />
    </div>
  );
}

const SLAY = ["S", "L", "A", "Y"];

function StoryVisual() {
  return (
    <Link
      href="/generate"
      className="glass-chip pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-xl px-7 py-3.5 text-lg font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      Start with your story
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}

function FrameworkVisual() {
  // Tile centres along a 236px row: 44px tiles, 20px gaps.
  const xs = [22, 86, 150, 214];
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <div className="flex gap-5">
        {SLAY.map((l) => (
          <span key={l} className="glass-chip font-display grid h-11 w-11 place-items-center rounded-xl text-lg font-bold text-white">
            {l}
          </span>
        ))}
      </div>
      <svg width="236" height="52" viewBox="0 0 236 52" fill="none" className="overflow-visible">
        {xs.map((x) => (
          <path key={x} d={`M${x} 0 V26`} className="dash-flow" />
        ))}
        <path d="M22 26 H214" className="dash-flow" />
        <path d="M118 26 V52" className="dash-flow" />
      </svg>
      <span className="glass-chip flex items-center gap-2.5 rounded-xl px-5 py-3 text-lg font-medium text-white">
        <span className="liquid-orb liquid-orb--xs shrink-0" />
        Your draft
      </span>
    </div>
  );
}

function PostsVisual() {
  const rows = [
    { voice: "Expert voice", title: "Authority draft", dot: "bg-[#B4C5FF]" },
    { voice: "Everyday voice", title: "Relatable draft", dot: "bg-[#4FD8EB]" },
  ];
  return (
    <div className="glass-chip w-[82%] max-w-[340px] rounded-2xl p-4 text-left text-white" aria-hidden="true">
      <p className="text-xs font-medium text-white/85">Two drafts, same story</p>
      <ul className="mt-3 space-y-2">
        {rows.map((r) => (
          <li key={r.title} className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-3 py-2.5">
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-[11px] text-white/75">
                <span className={`h-1.5 w-1.5 rounded-full ${r.dot}`} />
                {r.voice}
              </span>
              <span className="block truncate text-sm font-semibold">{r.title}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 rounded-lg border border-white/30 px-2 py-1 text-[11px]">
              <Copy size={11} />
              Copy
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-white/75">Paste straight into LinkedIn</p>
    </div>
  );
}

const STEPS = [
  {
    title: "Answer four questions",
    body: "What it's about, what happened, what you want people to take away, and who you're talking to. Plain answers are fine.",
    Visual: StoryVisual,
  },
  {
    title: "SLAY handles the structure",
    body: "Your answers become a hook, a lesson, the story itself and a question that gets real replies.",
    Visual: FrameworkVisual,
  },
  {
    title: "Copy and post",
    body: "Pick the Authority or the Relatable draft, change anything you like, and paste it into LinkedIn.",
    Visual: PostsVisual,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-section scroll-mt-24 px-4 py-24 sm:px-6 lg:px-[5%] lg:py-28">
      <div className="mx-auto max-w-[880px] text-center">
        <p className="text-[15px] font-semibold text-[#3B5BA9]">How it works</p>
        <h2 className="font-display mt-3 text-balance text-[clamp(2.1rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#1A1B21]">
          Four answers in. Two drafts out.
        </h2>
        <p className="mx-auto mt-5 max-w-[48ch] text-lg leading-relaxed text-[#45464F]">
          No prompts to write. It takes about three minutes.
        </p>
      </div>

      <ol className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
        {STEPS.map(({ title, body, Visual }, i) => (
          <li key={title}>
            <div className="relative aspect-[20/21] overflow-hidden rounded-[20px] bg-[#121318] shadow-[0_30px_60px_-35px_rgba(31,66,143,0.6)] transition-transform duration-300 hover:-translate-y-0.5">
              <Ground scene={SCENES[i]} />
              <div className="pointer-events-none relative flex h-full items-center justify-center p-6">
                <Visual />
              </div>
            </div>
            <p className="mt-7 text-sm font-semibold tabular-nums text-[#3B5BA9]">Step {i + 1}</p>
            <h3 className="font-display mt-1.5 text-[22px] font-bold tracking-[-0.025em] text-[#1A1B21]">{title}</h3>
            <p className="mt-2.5 max-w-[42ch] text-[17px] leading-[1.65] text-[#45464F]">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
