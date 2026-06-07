"use client";

import * as React from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { heroAssets, business } from "@/lib/data";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Cinematic full-bleed hero.
 *
 * Fake-3D recipe:
 *  - layer A: warm full-bleed background image, slow scale down on scroll
 *  - layer B: cutout pastry foreground, faster parallax + slight tilt
 *  - layer C: flour-dust overlay, slowest parallax for depth
 *
 * Hero stack discipline: 4 elements total (info pill, H1, subtext, CTAs).
 * No tagline below CTAs. No trust micro-strip inside the hero.
 */
export function Hero() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const headlineRef = React.useRef<HTMLHeadingElement>(null);
  const subtextRef = React.useRef<HTMLParagraphElement>(null);
  const pillRef = React.useRef<HTMLDivElement>(null);
  const ctaRef = React.useRef<HTMLDivElement>(null);
  const bgRef = React.useRef<HTMLDivElement>(null);
  const fgRef = React.useRef<HTMLDivElement>(null);
  const dustRef = React.useRef<HTMLDivElement>(null);
  const sideMetaRef = React.useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    if (reduced) return;
    const scope = sectionRef.current;
    if (!scope) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Entry timeline. Sequenced after the preloader has lifted.
      const tl = gsap.timeline({ delay: 1.0, defaults: { ease: "expo.out" } });

      // Pill
      tl.from(pillRef.current, {
        opacity: 0,
        y: 14,
        duration: 0.8,
      });

      // Headline lines, masked
      const lines = headlineRef.current?.querySelectorAll(".mask-line > span");
      if (lines && lines.length) {
        tl.from(
          lines,
          {
            yPercent: 110,
            duration: 1.2,
            stagger: 0.12,
            ease: "expo.out",
          },
          "-=0.5",
        );
      }

      tl.from(
        subtextRef.current,
        { opacity: 0, y: 16, duration: 0.9 },
        "-=0.6",
      );

      const ctaButtons = ctaRef.current?.children;
      if (ctaButtons) {
        tl.from(
          ctaButtons,
          { opacity: 0, y: 14, stagger: 0.08, duration: 0.7 },
          "-=0.4",
        );
      }

      tl.from(
        sideMetaRef.current,
        { opacity: 0, x: 24, duration: 0.9 },
        "-=0.7",
      );

      // Scroll-bound layered parallax
      gsap.to(bgRef.current, {
        yPercent: 12,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.to(fgRef.current, {
        yPercent: -18,
        rotate: -2.5,
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.to(dustRef.current, {
        yPercent: 6,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: "bottom top",
          scrub: 1.4,
        },
      });
    }, scope);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Welcome to Utica Bakery"
      className="relative isolate overflow-hidden bg-cream"
    >
      {/* Layer A: background photo */}
      <div ref={bgRef} className="absolute inset-0 -z-10">
        <Image
          src={heroAssets.background}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          /* TODO: Replace with real Utica Bakery hero macro pastry photograph */
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-cream/35 via-cream/10 to-cream/85"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-cream/55 via-transparent to-transparent"
        />
      </div>

      {/* Layer C: flour-dust overlay (above bg, below content) */}
      <div
        ref={dustRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[5] flour-dust opacity-20 mix-blend-screen"
      />

      <div className="container-page relative grid min-h-[100dvh] grid-cols-1 items-end gap-8 pb-12 pt-32 sm:pt-36 lg:grid-cols-12 lg:items-end lg:pb-16 lg:pt-24">
        {/* Left: copy column */}
        <div className="lg:col-span-7 xl:col-span-7">
          <div ref={pillRef} className="mb-7">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-espresso/15 bg-sugar/70 px-4 py-2 text-[12px] font-medium text-espresso/85 backdrop-blur-sm">
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-cherry"
              />
              Open Sat &amp; Sun, 10am to 6pm
            </span>
          </div>

          <h1
            ref={headlineRef}
            className="font-display text-hero-lg text-espresso"
          >
            <span className="mask-line">
              <span>Handcrafted</span>
            </span>{" "}
            <span className="mask-line">
              <span className="italic text-cherry">Italian</span>
            </span>{" "}
            <span className="mask-line">
              <span>pastries,</span>
            </span>
            <br />
            <span className="mask-line">
              <span>filled fresh</span>
            </span>{" "}
            <span className="mask-line">
              <span>to order.</span>
            </span>
          </h1>

          <p
            ref={subtextRef}
            className="mt-7 max-w-xl text-[17px] leading-relaxed text-espresso/75"
          >
            The Triangle&apos;s go-to Italian-European bakery for handcrafted,
            fresh-filled artisan pastries, breads, cookies, cakes, and more.
          </p>

          <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              href="#menu"
              size="lg"
              variant="primary"
              trailing={<ArrowUpRight size={17} strokeWidth={1.8} />}
            >
              See This Weekend&apos;s Menu
            </Button>
            <Button
              href="#visit"
              size="lg"
              variant="ghost"
              leading={<MapPin size={15} strokeWidth={1.7} />}
            >
              Plan Your Visit
            </Button>
          </div>
        </div>

        {/* Right: cutout pastry layer + meta. Hidden on small screens; the hero
            stays single-column so the headline carries the moment. */}
        <div className="relative hidden lg:col-span-5 lg:block">
          <div
            ref={fgRef}
            className="pointer-events-none relative mx-auto aspect-[4/5] w-full max-w-[460px]"
          >
            <div className="absolute inset-0 -translate-y-6 translate-x-4 rounded-[36px] bg-flour/50 blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-espresso/10 shadow-warm-lg">
              <Image
                src={heroAssets.foreground}
                alt="Macro view of a freshly filled Italian pastry."
                fill
                sizes="(max-width: 1024px) 0vw, 460px"
                className="object-cover"
                /* TODO: Replace with transparent cutout pastry PNG for true layered depth */
              />
            </div>
          </div>

          <div
            ref={sideMetaRef}
            className="absolute -bottom-2 right-0 hidden w-[230px] rounded-2xl border border-espresso/10 bg-sugar/85 p-5 text-[12px] leading-relaxed text-espresso/75 backdrop-blur-sm xl:block"
          >
            <p className="text-[11px] uppercase tracking-label text-espresso/40">
              Find us
            </p>
            <p className="mt-2 font-display text-[18px] leading-tight text-espresso">
              The black trailer on Upchurch.
            </p>
            <p className="mt-2">{business.address.full}</p>
          </div>
        </div>
      </div>

      {/* Bottom hairline as a quiet section terminator */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-espresso/15 to-transparent"
      />
    </section>
  );
}
