"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { getLocalSavedCount } from "@/lib/savedPosts";
import { useEffect, useState } from "react";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isGenerator = pathname === "/generate";
  const isLanding = pathname === "/";

  const [hasActiveSub, setHasActiveSub] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [portalLoading, setPortalLoading] = useState(false);
  const [savedCount, setSavedCount] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    async function checkSubscription() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setSavedCount(getLocalSavedCount());
        return;
      }
      setIsLoggedIn(true);

      const res = await fetch("/api/subscription/status");
      const { isPro } = await res.json();
      setHasActiveSub(isPro);

      const { count } = await supabase
        .from("saved_posts")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id);
      setSavedCount(count ?? 0);
    }

    checkSubscription();

    const refresh = () => checkSubscription();
    window.addEventListener("slay-post-saved", refresh);
    return () => window.removeEventListener("slay-post-saved", refresh);
  }, []);

  // The landing page is light (hero beams, light sections), so its glass uses the light tone.
  // The app pages are dark, so theirs stays dark glass with white text.
  const onLight = isLanding;

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  async function handleManageSubscription() {
    setPortalLoading(true);
    try {
      const res = await fetch("/api/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        // No active subscription — refresh status and redirect to pricing
        setHasActiveSub(false);
        router.push("/pricing");
      }
    } finally {
      setPortalLoading(false);
    }
  }

  const navLinks = [
    { href: "/#how-it-works", label: "How it works" },
    { href: "/#features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
  ];

  // Text tones: white on the dark hero and the dark app pages, ink once the glass is over light sections.
  const tone = onLight
    ? {
        text: "text-[#1A1B21]",
        link: "text-[#45464F] hover:text-[#1A1B21]",
        hoverBg: "hover:bg-[#1F428F]/[0.06]",
        ghost: "text-[#1A1B21] hover:bg-[#1F428F]/[0.06]",
        cta: "bg-[#1F428F] text-white hover:bg-[#3B5BA9]",
        badge: "bg-[#1F428F] text-white",
        mark: "bg-[#1F428F] text-white",
        rule: "border-[#1F428F]/10",
      }
    : {
        text: "text-white",
        link: "text-white/75 hover:text-white",
        hoverBg: "hover:bg-white/10",
        ghost: "text-white hover:bg-white/10",
        cta: "bg-white text-[#1A1B21] hover:bg-[#EEF0FA]",
        badge: "bg-white text-[#1F428F]",
        mark: "bg-white text-[#1F428F]",
        rule: "border-white/15",
      };

  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4FD8EB]";
  const savedIcon = (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path d="M3 2h9a1 1 0 011 1v10l-4.5-2.5L4 13V3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
  const savedBadge = savedCount > 0 && (
    <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${tone.badge}`}>{savedCount}</span>
  );

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${isLanding ? "fixed" : "sticky"} inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4`}
    >
      <div className={`nav-glass mx-auto max-w-[1180px] rounded-2xl transition-colors duration-300 ${onLight ? "nav-glass--light" : ""}`}>
        <nav className="flex h-14 items-center justify-between gap-4 pl-3 pr-2 sm:h-16 sm:pl-4">
          {/* Logo */}
          <Link href="/" className={`flex shrink-0 items-center gap-2.5 rounded-lg ${focus}`}>
            <span className={`flex h-8 w-8 items-center justify-center rounded-[9px] transition-colors duration-300 ${tone.mark}`}>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 4h10M3 8h7M3 12h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
            <span className={`text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-300 ${tone.text}`}>
              SLAY Writer
            </span>
          </Link>

          {/* Center nav — every page but the generator */}
          {!isGenerator && (
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className={`rounded-lg px-3 py-2 text-sm transition-colors ${tone.link} ${tone.hoverBg} ${focus}`}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/saved"
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors ${tone.link} ${tone.hoverBg} ${focus}`}
              >
                Saved
                {savedBadge}
              </Link>
            </div>
          )}

          {/* Right side */}
          <div className="flex items-center gap-1.5">
            {isGenerator ? (
              <>
                <Link href="/" className={`hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors sm:flex ${tone.link} ${focus}`}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Home
                </Link>
                <Link href="/saved" className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors ${tone.link} ${focus}`}>
                  {savedIcon}
                  Saved
                  {savedBadge}
                </Link>
                {hasActiveSub && (
                  <button
                    type="button"
                    onClick={handleManageSubscription}
                    disabled={portalLoading}
                    className={`hidden rounded-lg px-3 py-2 text-sm transition-colors disabled:opacity-50 sm:block ${tone.link} ${focus}`}
                  >
                    {portalLoading ? "Loading…" : "Manage subscription"}
                  </button>
                )}
                {isLoggedIn &&
                  (hasActiveSub ? (
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone.badge}`}>Pro</span>
                  ) : (
                    <Link
                      href="/pricing"
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${tone.rule} ${tone.ghost} ${focus}`}
                    >
                      Free
                    </Link>
                  ))}
                {isLoggedIn ? (
                  <button type="button" onClick={handleLogout} className={`rounded-lg px-3 py-2 text-sm transition-colors ${tone.link} ${focus}`}>
                    Log out
                  </button>
                ) : (
                  <Link href="/login" className={`rounded-lg px-3 py-2 text-sm transition-colors ${tone.link} ${focus}`}>
                    Log in
                  </Link>
                )}
              </>
            ) : (
              <>
                {isLoggedIn ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className={`hidden rounded-xl px-4 py-2.5 text-sm font-medium transition-colors md:inline-flex ${tone.ghost} ${focus}`}
                  >
                    Log out
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className={`hidden rounded-xl px-4 py-2.5 text-sm font-medium transition-colors md:inline-flex ${tone.ghost} ${focus}`}
                  >
                    Log in
                  </Link>
                )}

                <Link
                  href="/generate"
                  className={`hidden items-center rounded-xl px-4 py-2.5 text-sm font-medium shadow-[0_6px_16px_-8px_rgba(8,20,60,0.5)] transition-colors duration-300 md:inline-flex ${tone.cta} ${focus}`}
                >
                  {isLoggedIn ? "Open the app" : "Start writing"}
                </Link>

                {/* Mobile menu toggle */}
                <button
                  type="button"
                  className={`grid h-10 w-10 place-items-center rounded-xl transition-colors md:hidden ${tone.ghost} ${focus}`}
                  onClick={() => setMobileOpen((v) => !v)}
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    {mobileOpen ? (
                      <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    ) : (
                      <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    )}
                  </svg>
                </button>
              </>
            )}
          </div>
        </nav>

        {/* Mobile menu, inside the same glass */}
        <AnimatePresence>
          {mobileOpen && !isGenerator && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden md:hidden"
            >
              <div className={`flex flex-col gap-1 border-t px-2 pb-3 pt-2 ${tone.rule}`}>
                {navLinks.map(({ href, label }) => (
                  <Link
                    key={label}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-3 text-[15px] transition-colors ${tone.ghost} ${focus}`}
                  >
                    {label}
                  </Link>
                ))}
                <Link
                  href="/saved"
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-3 text-[15px] transition-colors ${tone.ghost} ${focus}`}
                >
                  Saved
                  {savedBadge}
                </Link>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {isLoggedIn ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        handleLogout();
                      }}
                      className={`rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${tone.rule} ${tone.ghost} ${focus}`}
                    >
                      Log out
                    </button>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl border px-4 py-3 text-center text-sm font-medium transition-colors ${tone.rule} ${tone.ghost} ${focus}`}
                    >
                      Log in
                    </Link>
                  )}
                  <Link
                    href="/generate"
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-center text-sm font-medium transition-colors ${tone.cta} ${focus}`}
                  >
                    {isLoggedIn ? "Open the app" : "Start writing"}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
