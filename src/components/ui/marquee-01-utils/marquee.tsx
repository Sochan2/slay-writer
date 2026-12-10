import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, CSSProperties } from "react";

// Magic UI marquee: the import the pasted marquee-01 expects (not included in
// the paste). Styling lives in plain CSS (.marquee* in globals.css) and the
// speed and spacing are passed as inline CSS variables, so no Tailwind
// arbitrary-variable classes are needed.
interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  reverse?: boolean;
  pauseOnHover?: boolean;
  /** Seconds for one full loop. Higher is slower. */
  duration?: number;
  /** Space between items, any CSS length. */
  gap?: string;
  /** How many copies of the children to render so the loop has no gap. */
  repeat?: number;
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  duration = 40,
  gap = "1rem",
  repeat = 4,
  style,
  children,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn("marquee", pauseOnHover && "marquee--pause", reverse && "marquee--reverse", className)}
      style={{ ...style, "--duration": `${duration}s`, "--gap": gap } as CSSProperties}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div key={i} aria-hidden={i > 0 ? true : undefined} className="marquee-track">
          {children}
        </div>
      ))}
    </div>
  );
}
