"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/** Classic Indigo (the landing page's palette): one colour pair per transition, cycling down the page. */
const BANDS = [
  ["#1F428F", "#4FD8EB"], // deep indigo → cyan
  ["#3B5BA9", "#8FA6EB"], // indigo → light indigo
  ["#4FD8EB", "#1F428F"], // cyan → deep indigo
] as const;

/** How long each transition lasts, in screen heights of scrolling (at least 1). */
const REVEAL_SCREENS = 1.6;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - (1 - t) ** 2;
const easeIn = (t: number) => t * t;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
/** Progress of `p` through the [from, to] part of the transition, 0–1. */
const span = (p: number, from: number, to: number) => clamp01((p - from) / (to - from));

/**
 * Smooth scrolling (Lenis) plus a circle transition between sections, after the
 * "inversion circle" pattern. When a section ends it holds still; a disc of brand colour
 * rises from below the screen to the centre and grows to fill it; the next section then
 * scrolls in inside a second circle that opens a step behind, leaving a ring of colour.
 *
 * Each child is one section; every child after the first gets the transition.
 * Only on screens with a mouse or trackpad, at least tablet-wide, and without
 * prefers-reduced-motion. On phones and touch-only devices, and for reduced motion, there
 * is no smoothing and no transition: sections just scroll.
 */
export function CircleScrollReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 768px)", () => {
      // ── Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in step ──
      const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.9 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const slots = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(":scope > [data-slot]"));
      const part = (slot: HTMLElement, name: string) => slot.querySelector<HTMLElement>(`[data-${name}]`)!;
      const revealEnds = new Map<HTMLElement, ScrollTrigger>();
      const refreshHooks: (() => void)[] = [];
      const vh = () => window.innerHeight;
      const distance = () => vh() * REVEAL_SCREENS;

      slots.forEach((slot, i) => {
        if (i === 0) return;
        const prevSlot = slots[i - 1];
        const prevHold = part(prevSlot, "hold");
        const band = part(slot, "band");
        const content = part(slot, "content");

        // Leave a gap after the previous section, so this one's top reaches the top of the
        // screen exactly when the transition ends. The held previous section covers it.
        const setGap = () => gsap.set(slot, { marginTop: distance() - Math.min(vh(), prevHold.offsetHeight) });
        setGap();
        ScrollTrigger.addEventListener("refreshInit", setGap);
        refreshHooks.push(setGap);

        // The transition starts once the previous section is fully on screen: its bottom at
        // the bottom of the screen, or for a section shorter than the screen, its top at the top.
        const holdStart = () => (prevHold.offsetHeight > vh() ? "bottom bottom" : "top top");

        // Hold the previous section still for the length of the transition.
        ScrollTrigger.create({
          trigger: prevSlot,
          start: holdStart,
          end: () => `+=${distance()}`,
          pin: prevHold,
          pinSpacing: false,
        });

        // Draw both circles for progress p. Coordinates are worked out from where things
        // are on screen right now, so the circles stay centred while the section moves.
        const draw = (p: number) => {
          const w = window.innerWidth;
          const h = vh();
          const full = Math.hypot(w / 2, h / 2) + 4;
          const small = Math.min(w, h) * 0.12;

          // 1. The colour disc rises from below the screen to the centre (0 → 0.3),
          // 2. then grows to fill the screen (0.3 → 0.8).
          const rise = easeOut(span(p, 0, 0.3));
          const grow = easeIn(span(p, 0.3, 0.8));
          const bandR = p <= 0.3 ? small * rise : lerp(small, full, grow);
          const bandY = lerp(h * 1.15, h / 2, rise);
          gsap.set(band, {
            clipPath: `circle(${bandR}px at ${w / 2}px ${bandY}px)`,
            visibility: p > 0 && p < 1 ? "visible" : "hidden",
          });

          // 3. The section opens inside it, a step behind (0.4 → 0.95).
          const open = easeInOut(span(p, 0.4, 0.95));
          if (open >= 1) {
            gsap.set(content, { clipPath: "none" });
          } else {
            const top = content.getBoundingClientRect().top;
            gsap.set(content, { clipPath: `circle(${full * open}px at ${w / 2}px ${h / 2 - top}px)` });
          }
        };

        const st = ScrollTrigger.create({
          trigger: prevSlot,
          start: holdStart,
          end: () => `+=${distance()}`,
          onUpdate: (self) => draw(self.progress),
          onRefresh: (self) => draw(self.progress),
        });
        draw(st.progress);
        revealEnds.set(slot, st);
      });

      // In-page links ("#features", "/#features") land where the section is fully open,
      // not at the start of its transition.
      const scrollToHash = (hash: string, immediate = false) => {
        const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
        const slot = target?.closest<HTMLElement>("[data-slot]");
        if (!target || !slot || !root.contains(slot)) return false;
        const st = revealEnds.get(slot);
        lenis.scrollTo(st ? st.end : target, { immediate });
        return true;
      };
      const onClick = (e: MouseEvent) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
        if (!a) return;
        const url = new URL(a.href, location.href);
        if (url.pathname !== location.pathname || url.origin !== location.origin) return;
        if (scrollToHash(url.hash)) {
          e.preventDefault();
          history.replaceState(null, "", url.hash);
        }
      };
      document.addEventListener("click", onClick, true);

      // Section heights settle once images and fonts load.
      const onLoad = () => {
        ScrollTrigger.refresh();
        if (location.hash) scrollToHash(location.hash, true);
      };
      if (document.readyState === "complete") requestAnimationFrame(onLoad);
      else window.addEventListener("load", onLoad);

      return () => {
        document.removeEventListener("click", onClick, true);
        window.removeEventListener("load", onLoad);
        refreshHooks.forEach((fn) => ScrollTrigger.removeEventListener("refreshInit", fn));
        gsap.ticker.remove(tick);
        lenis.destroy();
        slots.forEach((slot) => {
          gsap.set(slot, { clearProps: "marginTop" });
          slot.querySelectorAll("[data-band], [data-content]").forEach((el) => gsap.set(el, { clearProps: "all" }));
        });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {Children.map(children, (child, i) => {
        const [from, to] = BANDS[(i - 1 + BANDS.length) % BANDS.length];
        return (
          <div data-slot className="relative" style={{ zIndex: i + 1 }}>
            {i > 0 && (
              <div
                data-band
                aria-hidden="true"
                className="pointer-events-none invisible fixed inset-0"
                style={{ background: `radial-gradient(circle at 50% 50%, ${from} 0%, ${to} 75%)` }}
              />
            )}
            <div data-content className="relative">
              <div data-hold>{child}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
