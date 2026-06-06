"use client";

import * as React from "react";
import { Clock3, MapPin, Sparkles, Wheat } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { processPoints } from "@/lib/data";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const icons = [Clock3, Sparkles, Wheat, MapPin];

export function ProcessSection() {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;
    const tween = fadeUp(scope.querySelectorAll(".process-reveal"), {
      stagger: 0.1,
      start: "top 76%",
    });
    return () => tween?.scrollTrigger?.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Bakery process"
      className="relative overflow-hidden bg-espresso py-24 text-sugar md:py-32"
    >
      <div aria-hidden className="absolute inset-0 bg-paper-grain opacity-[0.08] mix-blend-screen" />
      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel tone="cream">Why it tastes different</SectionLabel>
            <h2 className="process-reveal mt-5 font-display text-display-md text-sugar">
              Built slowly, served fresh, gone by Sunday night.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-5 md:grid-cols-2">
              {processPoints.map((point, index) => {
                const Icon = icons[index];
                return (
                  <article
                    key={point.number}
                    className={cn(
                      "process-reveal border-t border-sugar/18 pt-6",
                      index === 1 ? "md:mt-16" : "",
                      index === 2 ? "md:-mt-4" : "",
                    )}
                  >
                    <div className="flex items-center justify-between gap-5">
                      <span className="text-[12px] uppercase tracking-label text-sugar/40">
                        {point.number}
                      </span>
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-sugar/18 bg-sugar/5 text-gold">
                        <Icon size={18} strokeWidth={1.6} />
                      </span>
                    </div>
                    <h3 className="mt-7 font-display text-[30px] leading-tight text-sugar">
                      {point.title}
                    </h3>
                    <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-sugar/67">
                      {point.body}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
