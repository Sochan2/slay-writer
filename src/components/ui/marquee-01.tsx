import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee-01-utils/marquee";

/*
 * Adapted from the 21st.dev marquee-01 testimonial demo:
 * - Reviews come in as a prop (the page's real testimonials), no stock profiles.
 * - No avatar or @handle: name, role and country only.
 * - Card colours from Classic Indigo; full quotes instead of a 2-line clamp.
 * - Slower scroll (45s per loop instead of 20s).
 * - One row until there are at least 6 reviews, so the same quote never shows twice side by side.
 */

export type Review = {
  name: string;
  role: string;
  location: string;
  quote: string;
};

// "Star" icon by Icons8 (Fluency style), https://icons8.com. Credited in the footer.
function Stars() {
  return (
    <span className="flex gap-1" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Image key={i} src="/icons/star.png" alt="" width={20} height={20} className="h-5 w-5" />
      ))}
    </span>
  );
}

const ReviewCard = ({ name, role, location, quote }: Review) => {
  return (
    <Card className="relative flex h-full w-[300px] flex-col overflow-hidden rounded-2xl border-[#3B5BA9]/10 bg-white p-6 text-[#1A1B21] shadow-[0_18px_40px_-24px_rgba(31,66,143,0.35)] transition-colors duration-200 hover:border-[#3B5BA9]/25 sm:w-[360px]">
      <CardContent className="flex flex-1 flex-col gap-5 p-0">
        <Stars />
        <p className="flex-1 text-[15px] leading-relaxed text-[#1A1B21]">&ldquo;{quote}&rdquo;</p>
        <div className="border-t border-[#3B5BA9]/10 pt-4">
          <p className="font-display text-base font-bold tracking-[-0.01em] text-[#1A1B21]">{name}</p>
          <p className="mt-0.5 text-sm text-[#585E71]">
            {role} · {location}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default function TestimonialMarquee({ reviews }: { reviews: Review[] }) {
  const rows = reviews.length >= 6
    ? [reviews.slice(0, Math.ceil(reviews.length / 2)), reviews.slice(Math.ceil(reviews.length / 2))]
    : [reviews];

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      {rows.map((row, i) => (
        <Marquee key={i} reverse={i === 1} pauseOnHover repeat={6} duration={45} gap="1.25rem">
          {row.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </Marquee>
      ))}
      <div className="marquee-fade-l pointer-events-none absolute inset-y-0 left-0 w-1/6" />
      <div className="marquee-fade-r pointer-events-none absolute inset-y-0 right-0 w-1/6" />
    </div>
  );
}
