// Built using Hyperiux Vault: https://vault.hyperiux.com
// Adapted: `inline` renders only the heading (no full-screen section) so it can sit in a layout,
// characters are grouped per word so words never break mid-line, and `highlight` colours words.

"use client";

import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { gsap } from "gsap";

type StaggerFrom = "left" | "right" | "center" | "random";
type SplitBy = "characters" | "words" | "lines";
type TextAlign = "left" | "center" | "right";
type DropTextVariant = "drop" | "perspective";
type DropTextEase =
  | "linear"
  | "power2.out"
  | "power2.in"
  | "power2.inOut"
  | "back.out(1.7)"
  | "bounce.out"
  | "circ.out"
  | "expo.out";

type DropTextProps = {
  text?: string;
  variant?: DropTextVariant;
  splitBy?: SplitBy;
  staggerFrom?: StaggerFrom;
  xOffset?: number;
  yOffset?: number;
  rotate?: number;
  blur?: number;
  scaleFrom?: number;
  startOpacity?: number;
  fontSize?: number;
  fontColor?: string;
  textAlign?: TextAlign;
  lineHeight?: number;
  letterSpacing?: number;
  backgroundColor?: string;
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: DropTextEase;
  animateOnScroll?: boolean;
  className?: string;
  /** Render only the heading, styled by `className`, instead of the full-screen demo section. */
  inline?: boolean;
  /** Heading tag. */
  as?: "h1" | "h2" | "h3" | "p";
  /** Words (punctuation ignored) to colour with `highlightClassName`. */
  highlight?: string[];
  highlightClassName?: string;
};

const DEFAULT_TEXT = "Motion Makes Spaces Move";

type Word = { pieces: string[]; tail: string; trailingSpace: boolean; bare: string };

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia?.(REDUCED_MOTION);
  mq?.addEventListener?.("change", onChange);
  return () => mq?.removeEventListener?.("change", onChange);
}
function getReducedMotion() {
  return window.matchMedia?.(REDUCED_MOTION).matches ?? false;
}

function mapStaggerFrom(staggerFrom: StaggerFrom) {
  if (staggerFrom === "left") return "start";
  if (staggerFrom === "right") return "end";
  return staggerFrom;
}

/** Lines → one piece per line; otherwise words, each split into characters when asked. */
function splitText(text: string, splitBy: SplitBy): Word[][] {
  const lines = text.split(/\n/);
  if (splitBy === "lines") {
    return lines.map((line) => [{ pieces: [line], tail: "", trailingSpace: false, bare: line }]);
  }
  return lines.map((line) =>
    (line.match(/\S+\s*/g) ?? []).map((raw) => {
      const word = raw.trimEnd();
      // Trailing punctuation rides with the letter before it, so pairs like "y." keep their kerning.
      const [, core = word, tail = ""] = word.match(/^(.*?)([^\p{L}\p{N}]*)$/u) ?? [];
      const pieces = splitBy === "characters" ? Array.from(core || word) : [core || word];
      if (core && tail) pieces[pieces.length - 1] += tail;
      return {
        pieces,
        tail: core ? tail : "",
        trailingSpace: raw.length > word.length,
        bare: word.replace(/[^\p{L}\p{N}'-]/gu, "").toLowerCase(),
      };
    }),
  );
}

export default function DropText({
  text = DEFAULT_TEXT,
  variant = "drop",
  splitBy = "characters",
  staggerFrom = "random",
  xOffset = 0,
  yOffset = -115,
  rotate = 0,
  blur = 0,
  scaleFrom = 1,
  startOpacity = 0,
  fontSize = 6,
  fontColor = "#ffffff",
  textAlign = "center",
  lineHeight = 1,
  letterSpacing = 0,
  backgroundColor = "#101113",
  duration = 0.5,
  delay = 0,
  stagger = 0.05,
  ease = "power2.out",
  animateOnScroll = false,
  className = "",
  inline = false,
  as: Tag = "h2",
  highlight = [],
  highlightClassName = "",
}: DropTextProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLHeadingElement>(null);
  const lines = useMemo(() => splitText(text, splitBy), [text, splitBy]);
  const highlighted = useMemo(() => new Set(highlight.map((w) => w.toLowerCase())), [highlight]);
  const prefersReducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const initialPieceStyle: CSSProperties = prefersReducedMotion
    ? {}
    : {
        opacity: startOpacity,
        filter: blur ? `blur(${blur}px)` : undefined,
        transform: [
          `translate3d(${xOffset}px, ${yOffset}px, ${variant === "perspective" ? -420 : 0}px)`,
          `rotate(${rotate}deg)`,
          `rotateX(${variant === "perspective" ? 68 : 0}deg)`,
          `scale(${scaleFrom})`,
        ].join(" "),
      };

  const playAnimation = useCallback(() => {
    if (!containerRef.current) return;
    const pieces = containerRef.current.querySelectorAll<HTMLElement>("[data-drop-piece]");

    gsap.killTweensOf(pieces);

    if (prefersReducedMotion) {
      gsap.set(pieces, { x: 0, y: 0, z: 0, rotate: 0, rotateX: 0, scale: 1, opacity: 1, filter: "none" });
      return;
    }

    gsap.fromTo(
      pieces,
      {
        x: xOffset,
        y: yOffset,
        z: variant === "perspective" ? -420 : 0,
        rotate,
        rotateX: variant === "perspective" ? 68 : 0,
        scale: scaleFrom,
        opacity: startOpacity,
        filter: `blur(${blur}px)`,
      },
      {
        x: 0,
        y: 0,
        z: 0,
        rotate: 0,
        rotateX: 0,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        duration,
        delay,
        stagger: { each: stagger, from: mapStaggerFrom(staggerFrom) },
        ease,
        // Leave no transform/filter behind once settled, so the text stays crisp.
        clearProps: "transform,filter",
      },
    );
  }, [blur, delay, duration, ease, prefersReducedMotion, rotate, scaleFrom, stagger, staggerFrom, startOpacity, variant, xOffset, yOffset]);

  useEffect(() => {
    let frame = 0;
    let cancelled = false;
    const container = containerRef.current;
    const kill = () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      if (container) gsap.killTweensOf(container.querySelectorAll("[data-drop-piece]"));
    };
    const playAfterPaint = () => {
      const fontsReady = "fonts" in document ? document.fonts.ready : Promise.resolve();
      fontsReady.finally(() => {
        if (cancelled) return;
        frame = requestAnimationFrame(() => {
          if (!cancelled) playAnimation();
        });
      });
    };

    const target = inline ? containerRef.current : sectionRef.current;
    if (!animateOnScroll || !target) {
      playAfterPaint();
      return kill;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) playAfterPaint();
      },
      { threshold: 0.45 },
    );
    observer.observe(target);

    return () => {
      observer.disconnect();
      kill();
    };
  }, [animateOnScroll, inline, playAnimation, lines]);

  const pieceClass = splitBy === "lines" ? "block" : "inline-block";
  const pieceStyle: CSSProperties = {
    ...initialPieceStyle,
    backfaceVisibility: variant === "perspective" ? "hidden" : undefined,
    transformStyle: variant === "perspective" ? "preserve-3d" : undefined,
  };

  const heading = (
    <Tag
      ref={containerRef}
      aria-label={text}
      className={inline ? className : "m-0 block w-full select-none whitespace-pre-wrap"}
      style={
        inline
          ? { transformStyle: variant === "perspective" ? "preserve-3d" : undefined }
          : {
              color: fontColor,
              fontSize: `${fontSize}vw`,
              fontWeight: 400,
              letterSpacing: `${letterSpacing}em`,
              lineHeight,
              textAlign,
              transformStyle: variant === "perspective" ? "preserve-3d" : undefined,
            }
      }
    >
      {lines.map((words, li) => (
        <span key={li} aria-hidden="true" className={splitBy === "lines" ? "block" : undefined}>
          {words.map((word, wi) => (
            <span key={wi}>
              <span className="inline-block whitespace-nowrap">
                {word.pieces.map((piece, pi) => {
                  const last = pi === word.pieces.length - 1;
                  const body = last && word.tail ? piece.slice(0, -word.tail.length) : piece;
                  return (
                    <span key={pi} data-drop-piece className={pieceClass} style={pieceStyle}>
                      {highlighted.has(word.bare) ? <span className={highlightClassName}>{body}</span> : body}
                      {last ? word.tail : null}
                    </span>
                  );
                })}
              </span>
              {word.trailingSpace ? " " : null}
            </span>
          ))}
          {li < lines.length - 1 && splitBy !== "lines" ? <br /> : null}
        </span>
      ))}
    </Tag>
  );

  if (inline) return heading;

  return (
    <section
      ref={sectionRef}
      className={`flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-16 ${className}`}
      style={{
        backgroundColor,
        perspective: variant === "perspective" ? "900px" : undefined,
      }}
    >
      {heading}
    </section>
  );
}
