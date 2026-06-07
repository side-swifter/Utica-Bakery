"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { menuCategories } from "@/lib/data";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function MenuSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = React.useState(menuCategories[0].id);
  const active = menuCategories.find((category) => category.id === activeCategory) ?? menuCategories[0];

  React.useEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;
    const tween = fadeUp(scope.querySelectorAll(".menu-reveal"), {
      stagger: 0.08,
      start: "top 78%",
    });
    return () => tween?.scrollTrigger?.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="menu"
      aria-labelledby="menu-heading"
      className="relative bg-cream py-24 md:py-32"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel>Rotating menu</SectionLabel>
            <h2 id="menu-heading" className="menu-reveal mt-5 font-display text-display-lg text-espresso">
              This weekend&apos;s bakery case
            </h2>
          </div>
          <p className="menu-reveal max-w-xl text-[16px] leading-relaxed text-espresso/70 lg:col-span-5">
            Our menu changes somewhat weekly based on what we&apos;re baking. Use this as a guide, then call or follow Facebook for the latest weekend offerings.
          </p>
        </div>

        <div className="menu-reveal mt-12 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Bakery menu categories">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "shrink-0 rounded-full border px-5 py-3 text-sm font-medium transition-colors",
                activeCategory === category.id
                  ? "border-cherry bg-cherry text-sugar"
                  : "border-espresso/15 bg-sugar/55 text-espresso/70 hover:border-espresso/35 hover:text-espresso",
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {active.items.map((item, index) => (
            <article
              key={item.name}
              className={cn(
                "menu-reveal group overflow-hidden rounded-[22px] border border-espresso/10 bg-sugar shadow-warm transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-warm-lg",
                index === 0 ? "md:translate-y-6" : "",
                index === 2 ? "xl:translate-y-10" : "",
              )}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-flour/40">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 330px"
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  /* TODO: Replace with real Utica Bakery menu item photography */
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-[25px] leading-tight text-espresso">
                      {item.name}
                    </h3>
                    {"price" in item && item.price && (
                      <p className="mt-1 font-display text-[18px] leading-none text-cherry">
                        {item.price as string}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 rounded-full bg-pistachio/12 px-3 py-1 text-[11px] font-medium text-pistachio-300">
                    {item.tag}
                  </span>
                </div>
                <p className="mt-4 text-[14px] leading-relaxed text-espresso/64">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="menu-reveal mt-14 flex flex-col items-start justify-between gap-5 border-t border-espresso/10 pt-8 md:flex-row md:items-center">
          <p className="max-w-lg text-[14px] leading-relaxed text-espresso/58">
            {active.blurb} Selection changes with the bake, the weather, and what sold out first.
          </p>
          <Button href="#order" trailing={<ArrowUpRight size={16} />}>
            Ask About This Weekend&apos;s Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
