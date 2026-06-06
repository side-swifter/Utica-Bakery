"use client";

import * as React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { galleryImages } from "@/lib/data";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function GallerySection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    if (reduced) return;
    const scope = sectionRef.current;
    if (!scope) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(scope.querySelectorAll(".gallery-copy"), {
        opacity: 0,
        y: 22,
        duration: 1,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: scope, start: "top 78%", once: true },
      });

      gsap.matchMedia().add("(min-width: 1024px)", () => {
        gsap.to(".gallery-col-a", {
          yPercent: -5,
          ease: "none",
          scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: 1 },
        });
        gsap.to(".gallery-col-b", {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative bg-sugar py-24 md:py-32"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel>Bakery light</SectionLabel>
            <h2 id="gallery-heading" className="gallery-copy mt-5 font-display text-display-lg text-espresso">
              Crust, cream, sugar, hands, heat.
            </h2>
          </div>
          <p className="gallery-copy max-w-xl text-[16px] leading-relaxed text-espresso/68 lg:col-span-5">
            The page is ready for real Utica Bakery photography. Until then, these placeholders carry the intended rhythm: product, process, place, and detail.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4 lg:items-start">
          {galleryImages.map((image, index) => (
            <div
              key={image.src}
              className={cn(
                index % 2 === 0 ? "gallery-col-a" : "gallery-col-b",
                index === 1 || index === 5 ? "lg:mt-20" : "",
                index === 3 ? "lg:mt-10" : "",
              )}
            >
              <ImageReveal
                src={image.src}
                alt={image.alt}
                className={cn("group rounded-[18px] border border-espresso/10 shadow-warm", image.aspect)}
                imageClassName="transition-transform duration-700 ease-out-expo group-hover:scale-105"
                sizes="(max-width: 768px) 48vw, (max-width: 1024px) 45vw, 24vw"
                parallaxAmount={index % 2 === 0 ? -20 : -34}
                direction={index % 3 === 0 ? "left" : "up"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
