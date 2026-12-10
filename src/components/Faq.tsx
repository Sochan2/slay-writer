"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Mail, MessagesSquare, Plus } from "lucide-react";

// Same address as the privacy and terms pages.
const CONTACT_EMAIL = "sochan567890@gmail.com";

const EASE = [0.22, 1, 0.36, 1] as const;

const FAQS = [
  {
    q: "Is it really free to start?",
    a: "Yes. You get 10 free generations per month, no credit card required. Upgrade to Pro anytime for unlimited access.",
  },
  {
    q: "Will it sound like me, or like a robot?",
    a: "Every draft is built from your own story and the details you give it. The structure comes from SLAY; the substance comes from you. You can change anything before you post.",
  },
  {
    q: "What's the difference between Authority and Relatable posts?",
    a: "The Authority draft speaks as someone who has worked it out: direct and confident. The Relatable draft is more personal and admits what was hard. Both follow SLAY, so pick whichever fits the day.",
  },
  {
    q: "How is this different from ChatGPT?",
    a: "With ChatGPT you start from an empty box and have to know what to ask. Here you answer four plain questions and get two LinkedIn drafts in the SLAY structure, already formatted to paste.",
  },
  {
    q: "Can I save my generated posts?",
    a: "Yes. Sign in with Google to save posts to your account and access them anytime. Guest users can save locally to their browser.",
  },
];

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li
      className={`rounded-2xl border bg-white transition-colors duration-200 ${
        open ? "border-[#3B5BA9]/30 shadow-[0_18px_40px_-28px_rgba(31,66,143,0.45)]" : "border-[#3B5BA9]/12 hover:border-[#3B5BA9]/25"
      }`}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          className="flex w-full items-center justify-between gap-5 rounded-2xl px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B5BA9] sm:px-6 sm:py-5"
        >
          <span className="text-base font-semibold text-[#1A1B21] sm:text-lg">{q}</span>
          <span
            aria-hidden="true"
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors duration-200 ${
              open ? "bg-[#3B5BA9] text-white" : "bg-[#DBE1FF] text-[#1F428F]"
            }`}
          >
            <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25, ease: EASE }} className="grid">
              <Plus size={24} strokeWidth={2.25} />
            </motion.span>
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-[62ch] px-5 pb-5 text-[15px] leading-relaxed text-[#45464F] sm:px-6 sm:pb-6">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <section id="faq" className="bg-section-alt scroll-mt-20 px-4 py-24 sm:px-6 lg:px-[5%] lg:py-28">
        <div className="mx-auto max-w-[1180px]">
          <p className="text-[15px] font-semibold text-[#3B5BA9]">FAQ</p>
          <h2 className="font-display mt-3 max-w-[16ch] text-balance text-[clamp(2.1rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#1A1B21]">
            Questions people ask first
          </h2>

          <div className="mt-12 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
            <ul className="space-y-3">
              {FAQS.map((item, i) => (
                <FaqItem
                  key={item.q}
                  q={item.q}
                  a={item.a}
                  open={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </ul>

            <aside className="flex flex-col items-center rounded-2xl border border-[#3B5BA9]/12 bg-white px-6 py-10 text-center shadow-[0_18px_40px_-28px_rgba(31,66,143,0.45)] lg:sticky lg:top-28">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#DBE1FF] text-[#1F428F]" aria-hidden="true">
                <MessagesSquare size={26} />
              </span>
              <p className="font-display mt-6 text-xl font-bold tracking-[-0.02em] text-[#1A1B21]">Still wondering about something?</p>
              <p className="mt-3 max-w-[30ch] text-[15px] leading-relaxed text-[#45464F]">
                Ask about your plan, your drafts or anything else. A real person replies.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Question about SLAY Writer")}`}
                className="indigo-button mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B5BA9]"
              >
                <Mail size={18} aria-hidden="true" />
                Email us
              </a>
            </aside>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
