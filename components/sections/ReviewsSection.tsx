"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { reviews } from "@/lib/data";

export function ReviewsSection() {
  const [active, setActive] = React.useState(0);

  const go = React.useCallback((direction: number) => {
    setActive((current) => (current + direction + reviews.length) % reviews.length);
  }, []);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden bg-cream py-24 md:py-32"
    >
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel>Local love</SectionLabel>
            <h2 id="reviews-heading" className="mt-5 font-display text-display-md text-espresso">
              People come for the pastries. They come back for the craft.
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-espresso/58 lg:col-span-5">
            Review themes paraphrased from Google, Facebook, and Yelp. No exact customer quotes.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-center">
          <div className="relative min-h-[320px] overflow-hidden rounded-[26px] border border-espresso/10 bg-sugar p-7 shadow-warm md:p-10">
            <Quote className="text-cherry/60" size={30} strokeWidth={1.5} />
            {reviews.map((review, index) => (
              <article
                key={`${review.source}-${review.name}`}
                aria-hidden={active !== index}
                className={`absolute inset-x-7 top-20 transition-[opacity,transform] duration-500 ease-out-expo md:inset-x-10 ${
                  active === index ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                <p className="max-w-3xl font-display text-[32px] leading-[1.15] text-espresso md:text-[48px]">
                  {review.body}
                </p>
                <div className="mt-8 flex items-center gap-3 text-[13px] text-espresso/55">
                  <span>{review.name}</span>
                  <span aria-hidden className="h-px w-8 bg-espresso/18" />
                  <span>{review.source}</span>
                </div>
              </article>
            ))}
          </div>

          <div>
            <div className="grid gap-3">
              {reviews.slice(0, 5).map((review, index) => (
                <button
                  key={review.body}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`rounded-[16px] border p-4 text-left text-[14px] leading-relaxed transition-colors ${
                    active === index
                      ? "border-cherry/45 bg-cherry/8 text-espresso"
                      : "border-espresso/10 bg-sugar/45 text-espresso/58 hover:border-espresso/24"
                  }`}
                >
                  {review.body}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous review"
                onClick={() => go(-1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-espresso/15 text-espresso transition-colors hover:border-espresso/40"
              >
                <ChevronLeft size={18} strokeWidth={1.7} />
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={() => go(1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-espresso/15 text-espresso transition-colors hover:border-espresso/40"
              >
                <ChevronRight size={18} strokeWidth={1.7} />
              </button>
              <p className="ml-2 text-[12px] uppercase tracking-label text-espresso/40">
                {active + 1} / {reviews.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
