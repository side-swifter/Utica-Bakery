import Link from "next/link";
import { Instagram, Facebook } from "lucide-react";
import { business, navLinks } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-espresso text-cream/85">
      <div className="container-page py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="#top"
              className="inline-flex items-center gap-2.5 text-cream"
              aria-label="Utica Bakery, home"
            >
              <span
                aria-hidden
                className="grid h-9 w-9 place-items-center rounded-full border border-cream/30"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11 4 C 7 6, 7 16, 11 18 C 15 16, 15 6, 11 4 Z"
                    fill="#F6EFE3"
                  />
                </svg>
              </span>
              <span className="font-display text-2xl tracking-tight">
                {business.name}
              </span>
            </Link>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-cream/70">
              Handcrafted Italian and European pastries, breads, cookies, and cakes.
              Filled fresh, baked weekend mornings, built around old-world technique.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={business.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Utica Bakery on Facebook"
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-cream/60 hover:text-cream"
              >
                <Facebook size={17} strokeWidth={1.6} />
              </a>
              <a
                href={business.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Utica Bakery on Instagram"
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-cream/60 hover:text-cream"
              >
                <Instagram size={17} strokeWidth={1.6} />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-label text-cream/45">
              Explore
            </p>
            <ul className="mt-5 flex flex-col gap-3 text-[15px]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="underline-grow text-cream/85 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-label text-cream/45">
              Visit
            </p>
            <address className="mt-5 not-italic text-[15px] leading-relaxed text-cream/80">
              {business.address.street}
              <br />
              {business.address.city}, {business.address.region} {business.address.postal}
            </address>
            <dl className="mt-6 space-y-3 text-[15px] text-cream/80">
              <div className="flex justify-between gap-4">
                <dt>Saturday</dt>
                <dd className="text-cream">{business.hours[0].label}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Sunday</dt>
                <dd className="text-cream">{business.hours[1].label}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-cream/15 pt-3">
                <dt>Weekdays</dt>
                <dd className="text-cream/60">Closed</dd>
              </div>
            </dl>
            <ul className="mt-6 space-y-2 text-[15px]">
              <li>
                <a
                  href={business.phoneHref}
                  className="underline-grow text-cream transition-colors hover:text-cream"
                >
                  {business.phone}
                </a>
              </li>
              <li>
                <a
                  href={business.emailHref}
                  className="underline-grow text-cream/80 transition-colors hover:text-cream"
                >
                  {business.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-6 text-[12px] text-cream/50 md:flex-row md:items-center">
          <p>
            &copy; {year} {business.name}. All rights reserved.
          </p>
          <p className="text-cream/55">
            {/* TODO: Replace with the developer's real credit line */}
            Website concept by Akshay Sanjai
          </p>
        </div>
      </div>
    </footer>
  );
}
