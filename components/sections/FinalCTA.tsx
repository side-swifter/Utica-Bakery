import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { finalCtaAsset } from "@/lib/data";

export function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-espresso py-28 text-sugar md:py-36">
      <Image
        src={finalCtaAsset.src}
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
        /* TODO: Replace with cinematic Utica Bakery pastry close-up */
      />
      <div className="absolute inset-0 -z-10 bg-espresso/68" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-espresso/25 to-espresso/60" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-paper-grain opacity-[0.12] mix-blend-screen" />

      <div className="container-narrow text-center">
        <h2 className="font-display text-display-lg text-sugar">
          Make your weekend sweeter.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-sugar/78">
          Fresh-filled pastries, old-world technique, and a bakery case worth showing up for.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="#visit" variant="primary" size="lg" leading={<MapPin size={16} />}>
            Plan Your Visit
          </Button>
          <Button href="#order" variant="ghost" size="lg" trailing={<ArrowUpRight size={16} />} className="border-sugar/28 text-sugar hover:border-sugar/70 hover:bg-sugar/10">
            Order Ahead
          </Button>
        </div>
      </div>
    </section>
  );
}
