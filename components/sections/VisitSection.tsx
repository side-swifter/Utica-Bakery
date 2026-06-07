"use client";

import * as React from "react";
import { Facebook, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { business } from "@/lib/data";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function VisitSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const today = dayNames[new Date().getDay()];

  React.useEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;
    const tween = fadeUp(scope.querySelectorAll(".visit-reveal"), {
      stagger: 0.08,
      start: "top 78%",
    });
    return () => tween?.scrollTrigger?.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="visit"
      aria-labelledby="visit-heading"
      className="relative bg-sugar py-24 md:py-32"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Visit the trailer</SectionLabel>
            <h2 id="visit-heading" className="visit-reveal mt-5 font-display text-display-md text-espresso">
              Look for the black trailer on Upchurch Street.
            </h2>
            <p className="visit-reveal mt-5 max-w-md text-[16px] leading-relaxed text-espresso/68">
              Weekend bakery hours are simple: Saturday and Sunday from 10 to 6. Follow Facebook for current days of operation, holiday hours, and product offerings.
            </p>
            <div className="visit-reveal mt-9 flex flex-wrap gap-3">
              <Button href={business.mapDirections} leading={<MapPin size={16} />}>
                Get Directions
              </Button>
              <Button href={business.phoneHref} variant="ghost" leading={<Phone size={15} />}>
                Call Now
              </Button>
              <Button href={business.social.facebook} variant="ghost" leading={<Facebook size={15} />}>
                Follow on Facebook
              </Button>
            </div>
          </div>

          <div className="grid gap-5 lg:col-span-7 md:grid-cols-2">
            <div className="visit-reveal overflow-hidden rounded-[24px] border border-espresso/10 bg-flour/35 shadow-warm md:col-span-2">
              <div className="aspect-[16/9]">
                <iframe
                  title="Map to Utica Bakery at 430 Upchurch Street in Apex, NC"
                  src={business.mapEmbed}
                  className="h-full w-full border-0 grayscale-[20%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <article className="visit-reveal rounded-[22px] border border-espresso/10 bg-cream p-6 shadow-warm">
              <p className="text-[11px] uppercase tracking-label text-espresso/45">
                Address
              </p>
              <address className="mt-4 not-italic font-display text-[28px] leading-tight text-espresso">
                {business.address.street}
                <br />
                {business.address.city}, {business.address.region}
              </address>
              <p className="mt-5 text-[14px] leading-relaxed text-espresso/62">
                {business.phone}
                <br />
                {business.email}
              </p>
            </article>

            <article className="visit-reveal rounded-[22px] border border-espresso/10 bg-espresso p-6 text-sugar shadow-warm">
              <p className="text-[11px] uppercase tracking-label text-sugar/48">
                Hours
              </p>
              <dl className="mt-5 space-y-4 text-[15px]">
                {business.hours.map((hour) => (
                  <div
                    key={hour.day}
                    className={cn(
                      "flex justify-between gap-4 border-b border-sugar/12 pb-4",
                      today === hour.day ? "text-gold" : "text-sugar/82",
                    )}
                  >
                    <dt>{hour.day}</dt>
                    <dd>{hour.label}</dd>
                  </div>
                ))}
                <div className={cn("flex justify-between gap-4", !["Saturday", "Sunday"].includes(today) ? "text-gold" : "text-sugar/55")}>
                  <dt>Weekdays</dt>
                  <dd>Closed</dd>
                </div>
              </dl>
              <p className="mt-5 text-[13px] leading-relaxed text-sugar/55">
                {business.weekdayNote}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
