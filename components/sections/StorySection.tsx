"use client";

import * as React from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { storyAssets } from "@/lib/data";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Story section, asymmetric editorial split.
 * Left: stacked image pair with parallax depth.
 * Right: serif heading, copy, pull quote.
 *
 * Layout family for this section: stacked-image-pair + vertical-prose right.
 * Used only once per page per the layout-repetition rule.
 */
export function StorySection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    if (reduced) return;
    const scope = sectionRef.current;
    if (!scope) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const lines = scope.querySelectorAll(".story-mask > span");
      gsap.from(lines, {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: scope, start: "top 75%", once: true },
      });

      gsap.from(scope.querySelectorAll(".story-fade"), {
        opacity: 0,
        y: 24,
        duration: 1.0,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: scope, start: "top 70%", once: true },
      });

      // Parallax on the primary image
      gsap.to(scope.querySelector(".story-primary"), {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(scope.querySelector(".story-secondary"), {
        yPercent: -16,
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.from(scope.querySelector(".story-quote"), {
        opacity: 0,
        filter: "blur(8px)",
        y: 30,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: scope.querySelector(".story-quote"), start: "top 80%", once: true },
      });
    }, scope);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-label="Our story"
      className="relative bg-cream py-28 md:py-36"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Image column */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] w-full max-w-[560px] overflow-hidden rounded-[24px] border border-espresso/10 shadow-warm-lg">
              <div className="story-primary absolute inset-[-6%]">
                <Image
                  src={storyAssets.primary}
                  alt="A baker shaping dough on a floured surface."
                  fill
                  sizes="(max-width: 1024px) 90vw, 560px"
                  className="object-cover"
                  /* TODO: Replace with real baker/process photograph */
                />
              </div>
            </div>

            <div
              aria-hidden
              className="absolute -bottom-10 right-0 hidden h-[260px] w-[210px] overflow-hidden rounded-[18px] border border-espresso/10 shadow-warm-lg md:block lg:right-[-30px]"
            >
              <div className="story-secondary absolute inset-[-10%]">
                <Image
                  src={storyAssets.secondary}
                  alt=""
                  fill
                  sizes="210px"
                  className="object-cover"
                  /* TODO: Replace with secondary process detail */
                />
              </div>
            </div>
          </div>

          {/* Copy column */}
          <div className="lg:col-span-6 lg:pl-6">
            <SectionLabel>The craft</SectionLabel>

            <h2 className="mt-5 font-display text-display-lg text-espresso">
              <span className="block overflow-hidden">
                <span className="story-mask inline-block">
                  <span>Old-world technique.</span>
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="story-mask inline-block italic text-cherry">
                  <span>Weekend-morning magic.</span>
                </span>
              </span>
            </h2>

            <div className="story-fade mt-7 max-w-[58ch] space-y-5 text-[17px] leading-relaxed text-espresso/75">
              <p>
                We bake fresh using traditional methods, filling each pastry to
                order with house-made custards and creams. Crisp shells, soft
                breads, rich cakes. Every detail tuned to feel like the bakery
                you remember.
              </p>
              <p>
                A weekend trailer on Upchurch Street, run by people who care
                about the difference between a good cannoli and the real thing.
                Show up early. Bring a friend. Bring a box home.
              </p>
            </div>

            <figure className="story-quote mt-12 border-l-2 border-cherry/70 pl-6">
              <blockquote className="font-display text-[26px] leading-snug text-espresso md:text-[30px]">
                &ldquo;Fresh daily. Filled to order. The way it should be.&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-[12px] uppercase tracking-label text-espresso/50">
                The bakery, in one line
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
