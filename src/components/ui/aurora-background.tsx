"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
  /** Extra classes for the aurora layer itself (e.g. a blend mode). */
  auroraClassName?: string;
}

/*
 * Adapted from the Aceternity aurora background for this project:
 * - Tailwind v4 has no --white / --blue-500 style globals, so the colour
 *   variables are defined on the element itself.
 * - Aurora colours come from the Classic Indigo palette (no violet).
 * - The outer <main> wrapper is dropped: the page already has a <main>.
 * - The keyframes live in globals.css (@theme --animate-aurora).
 * - auroraClassName styles the aurora layer (the hero uses a blend mode so
 *   the indigo sky underneath shows through instead of washing out).
 */
export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  auroraClassName,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col h-[100vh] items-center justify-center bg-zinc-50 dark:bg-zinc-900 text-slate-950",
        "[--white:#ffffff] [--black:#000000] [--transparent:transparent]",
        "[--aurora-1:#3B5BA9] [--aurora-2:#B4C5FF] [--aurora-3:#8FA6EB] [--aurora-4:#DBE1FF] [--aurora-5:#5A78C4]",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={cn(
            `
            [--white-gradient:repeating-linear-gradient(100deg,var(--white)_0%,var(--white)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--white)_16%)]
            [--dark-gradient:repeating-linear-gradient(100deg,var(--black)_0%,var(--black)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--black)_16%)]
            [--aurora:repeating-linear-gradient(100deg,var(--aurora-1)_10%,var(--aurora-2)_15%,var(--aurora-3)_20%,var(--aurora-4)_25%,var(--aurora-5)_30%)]
            [background-image:var(--white-gradient),var(--aurora)]
            dark:[background-image:var(--dark-gradient),var(--aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            filter blur-[10px] invert dark:invert-0
            after:content-[""] after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)]
            after:dark:[background-image:var(--dark-gradient),var(--aurora)]
            after:[background-size:200%,_100%]
            after:animate-aurora after:[background-attachment:fixed] after:mix-blend-difference
            pointer-events-none
            absolute -inset-[10px] opacity-50 will-change-transform`,

            showRadialGradient &&
              `[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,var(--transparent)_70%)]`,
            auroraClassName
          )}
        ></div>
      </div>
      {children}
    </div>
  );
};
