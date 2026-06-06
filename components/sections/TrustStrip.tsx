"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { trustStats } from "@/lib/data";

/**
 * Quiet credibility strip that sits between the hero and the story section.
 * No marquee here; the marquee budget is spent in the Reviews section.
 */
export function TrustStrip() {
  const [activeTheme, setActiveTheme] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setActiveTheme((i) => (i + 1) % trustStats.reviewThemes.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-label="Loved locally"
      className="relative border-y border-espresso/[0.07] bg-cream/70"
    >
      <div className="container-page py-10 md:py-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Rating block */}
          <div className="md:col-span-3">
            <div className="flex items-baseline gap-3">
              <AnimatedCounter
                to={trustStats.rating}
                decimals={1}
                duration={1.4}
                className="font-display text-5xl leading-none text-espresso"
              />
              <span className="font-display text-2xl leading-none text-espresso/40">
                /{trustStats.ratingMax}
              </span>
            </div>
            <div
              className="mt-3 flex items-center gap-1 text-cherry"
              aria-label={`${trustStats.rating} out of ${trustStats.ratingMax} stars`}
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  size={14}
                  strokeWidth={1.6}
                  fill="currentColor"
                  className="opacity-90"
                />
              ))}
            </div>
            <p className="mt-3 text-[12px] uppercase tracking-label text-espresso/45">
              Local favorite
            </p>
          </div>

          {/* Service area */}
          <div className="md:col-span-5">
            <p className="font-display text-[22px] leading-[1.25] text-espresso md:text-2xl">
              {trustStats.serviceArea}
            </p>
            <p className="mt-2 text-[14px] text-espresso/60">
              Fresh-filled pastries, house-made creams, old-world technique.
            </p>
          </div>

          {/* Crossfading review themes */}
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-label text-espresso/45">
              What people say
            </p>
            <div className="relative mt-3 h-[60px] overflow-hidden">
              {trustStats.reviewThemes.map((theme, i) => (
                <p
                  key={theme}
                  aria-hidden={activeTheme !== i}
                  className={`absolute inset-0 font-display text-[18px] leading-snug text-espresso/85 transition-[opacity,transform] duration-700 ease-out ${
                    activeTheme === i
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-2"
                  }`}
                >
                  &ldquo;{theme}&rdquo;
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
