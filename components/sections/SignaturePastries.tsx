"use client";

import * as React from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { signaturePastries } from "@/lib/data";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function SignaturePastries() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [active, setActive] = React.useState(0);
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    if (reduced) return;
    const scope = sectionRef.current;
    if (!scope) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(scope.querySelectorAll(".signature-fade"), {
        opacity: 0,
        y: 24,
        duration: 1,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: scope, start: "top 76%", once: true },
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const items = gsap.utils.toArray<HTMLElement>(".signature-item");

        ScrollTrigger.create({
          trigger: ".signature-pin",
          start: "top 16%",
          endTrigger: ".signature-list",
          end: "bottom 72%",
          pin: true,
          pinSpacing: false,
        });

        items.forEach((item, index) => {
          ScrollTrigger.create({
            trigger: item,
            start: "top center",
            end: "bottom center",
            onEnter: () => setActive(index),
            onEnterBack: () => setActive(index),
          });
        });

        gsap.from(".signature-image-shell", {
          clipPath: "inset(12% 18% 12% 18%)",
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: ".signature-pin", start: "top 72%", once: true },
        });

      });
    }, scope);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="signatures"
      aria-label="Signature pastries"
      className="relative overflow-hidden bg-sugar py-24 md:py-32"
    >
      <div aria-hidden className="absolute inset-0 bg-paper-grain opacity-[0.08]" />
      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="signature-pin lg:col-span-5">
            <SectionLabel>Signature case</SectionLabel>
            <h2 className="signature-fade mt-5 font-display text-display-lg text-espresso">
              The pieces people plan weekends around.
            </h2>
            <p className="signature-fade mt-5 max-w-md text-[16px] leading-relaxed text-espresso/68">
              Fresh-filled pastry, laminated dough, celebration trays, and savory breads made in a small-batch rhythm.
            </p>

            <div className="signature-image-shell signature-fade relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-[24px] border border-espresso/10 bg-flour/40 shadow-warm-lg lg:block">
              {signaturePastries.map((item, index) => (
                <Image
                  key={item.id}
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 1024px) 0vw, 520px"
                  className={cn(
                    "object-cover transition-[opacity,transform] duration-700 ease-out-expo",
                    active === index ? "scale-100 opacity-100" : "scale-105 opacity-0",
                  )}
                  /* TODO: Replace with real Utica Bakery signature pastry photography */
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[11px] uppercase tracking-label text-sugar/65">
                  {signaturePastries[active].note}
                </p>
                <p className="mt-2 font-display text-3xl text-sugar">
                  {signaturePastries[active].name}
                </p>
              </div>
            </div>
          </div>

          <div className="signature-list lg:col-span-7 lg:pt-24">
            <div className="grid gap-5 lg:block">
              {signaturePastries.map((item, index) => (
                <article
                  key={item.id}
                  className={cn(
                    "signature-item group border-t border-espresso/12 py-8 transition-opacity duration-500 lg:py-14",
                    active === index ? "lg:opacity-100" : "lg:opacity-45",
                  )}
                >
                  <div className="grid gap-5 md:grid-cols-[180px_1fr] md:items-center lg:block">
                    <div className="relative aspect-[5/4] overflow-hidden rounded-[18px] border border-espresso/10 bg-flour/40 md:aspect-square lg:hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 768px) 90vw, 180px"
                        className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                        /* TODO: Replace with real Utica Bakery photography */
                      />
                    </div>
                    <div>
                      <div className="flex items-start justify-between gap-6">
                        <p className="font-display text-[34px] leading-none text-espresso md:text-[44px]">
                          {item.name}
                        </p>
                        <span className="mt-2 text-[12px] uppercase tracking-label text-cherry/70">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-espresso/72">
                        {item.short}
                      </p>
                      <p className="mt-5 hidden max-w-2xl text-[14px] leading-relaxed text-espresso/55 lg:block">
                        {item.long}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8">
              <Button href="#menu" variant="ghost" trailing={<ArrowUpRight size={16} />}>
                Explore the Case
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
