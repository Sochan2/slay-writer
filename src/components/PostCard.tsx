"use client";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

import { useState } from "react";

interface PostCardProps {
  title: string;
  subtitle: string;
  content: string;
  variant: "authority" | "relatable" | "rant";
  onSave?: () => void;
  isSaved?: boolean;
}

export function PostCard({ title, subtitle, content, variant, onSave, isSaved }: PostCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "copy_post", {
        event_category: "engagement",
        event_label: "post_copied",
      });
    }
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for browsers that don't support clipboard API
      const textarea = document.createElement("textarea");
      textarea.value = content;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const badgeStyles =
    variant === "authority"
      ? "bg-[#DBE1FF]/50 text-[#3B5BA9] ring-1 ring-[#3B5BA9]/40"
      : variant === "relatable"
      ? "bg-emerald-50/50 text-emerald-700 ring-1 ring-emerald-200"
      : "bg-red-100/50 text-red-600 ring-1 ring-red-200";

  const accentBorder =
    variant === "authority"
      ? "border-t-[#3B5BA9]"
      : variant === "relatable"
      ? "border-t-emerald-500"
      : "border-t-red-500";

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border border-[#1F428F]/10 bg-white shadow-sm border-t-2 ${accentBorder} transition-shadow hover:shadow-md hover:shadow-[#1F428F]/40`}
    >
      {/* Card Header */}
      <div className="flex items-start justify-between border-b border-[#1F428F]/10 px-5 py-4">
        <div className="flex flex-col gap-1">
          <span
            className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeStyles}`}
          >
            {variant === "authority" ? "Expert Voice" : variant === "relatable" ? "Human Voice" : "Rant Mode"}
          </span>
          <h3 className="text-sm font-semibold text-[#1A1B21]">{title}</h3>
          <p className="text-xs text-[#757780]">{subtitle}</p>
        </div>

        <button
          onClick={handleCopy}
          aria-label={copied ? "Copied!" : "Copy to clipboard"}
          className={`ml-4 flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
            copied
              ? "border-emerald-200 bg-emerald-50/40 text-emerald-700"
              : "border-[#1F428F]/15 bg-[#EEF0FA] text-[#45464F] hover:border-[#1F428F]/25 hover:bg-[#DBE1FF] hover:text-[#1A1B21]"
          }`}
        >
          {copied ? (
            <>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M2 6l3 3 5-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <rect
                  x="4"
                  y="4"
                  width="7"
                  height="7"
                  rx="1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M8 4V2a1 1 0 00-1-1H2a1 1 0 00-1 1v5a1 1 0 001 1h2"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>

      {/* Post Content */}
      <div className="flex-1 overflow-auto px-5 py-4">
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#1A1B21]">
          {content}
        </pre>
      </div>

      {/* Footer with word count + save + copy */}
      <div className="border-t border-[#1F428F]/10 px-5 py-3 flex items-center justify-between gap-3">
        <p className="text-xs text-[#757780]">
          {content.trim().split(/\s+/).length} words · Ready to post on LinkedIn
        </p>
        <div className="flex items-center gap-2">
          {onSave !== undefined && (
            <button
              onClick={onSave}
              disabled={isSaved}
              aria-label={isSaved ? "Saved" : "Save post"}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                isSaved
                  ? "border-[#3B5BA9]/40 bg-[#DBE1FF]/40 text-[#3B5BA9] cursor-default"
                  : "border-[#1F428F]/15 bg-[#EEF0FA] text-[#45464F] hover:border-[#3B5BA9] hover:text-[#3B5BA9]"
              }`}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill={isSaved ? "currentColor" : "none"}
                aria-hidden="true"
              >
                <path
                  d="M2 2a1 1 0 011-1h6a1 1 0 011 1v9l-4-2-4 2V2z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
              {isSaved ? "Saved ✓" : "Save Post"}
            </button>
          )}
          <button
            onClick={handleCopy}
            className={`flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition-all ${
              copied
                ? "bg-emerald-600 text-white"
                : "bg-[#3B5BA9] text-white hover:bg-[#1F428F]"
            }`}
          >
            {copied ? (
              <>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                ✓ Copied!
              </>
            ) : (
              "Copy to clipboard"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
