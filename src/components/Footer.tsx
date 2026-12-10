import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Classic Indigo, the same set as the landing sections: primary-container #1F428F →
// primary #3B5BA9 gradient, light primary #DBE1FF / #B4C5FF for text, tertiary #4FD8EB
// for focus rings, ink #1A1B21 on the white button.
const INK = "#1A1B21";
const LIGHT = "#DBE1FF";

const linkClass =
  "rounded-sm text-[15px] text-white/80 transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4FD8EB]";

const columns = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Features", href: "/#features" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Start writing", href: "/generate" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="overflow-hidden px-4 pt-20 pb-8 sm:px-6 lg:px-[5%] lg:pt-24"
      style={{ background: "linear-gradient(180deg, #1F428F 0%, #3B5BA9 100%)", color: "#FFFFFF" }}
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Top: tagline + CTA */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-start">
          <h2 className="font-display max-w-[16ch] text-balance text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.04] tracking-[-0.04em]">
            Write the posts your network stops for
          </h2>
          <Link
            href="/generate"
            className="group inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl px-6 py-3 text-base font-medium shadow-[0_10px_30px_-12px_rgba(18,19,24,0.6)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4FD8EB]"
            style={{ backgroundColor: "#FFFFFF", color: INK }}
          >
            Start writing free
            <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <hr className="mt-16 border-t border-white/15" />

        {/* Middle: link columns */}
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-[repeat(3,minmax(0,180px))_1fr_auto]">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B4C5FF]">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="hidden lg:block" />

          <div>
           
          </div>
        </div>

        {/* Giant wordmark */}
        <div
          aria-hidden="true"
          className="font-display mt-20 select-none whitespace-nowrap text-center text-[clamp(3rem,14vw,12.5rem)] font-extrabold leading-[0.85] tracking-[-0.055em] lg:mt-24"
          style={{ color: LIGHT }}
        >
          SLAY Writer
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row">
          <p>© {year} SLAY Writer. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
