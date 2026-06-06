"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { navLinks, business } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Transparent over the hero, then warms into a blurred cream sticky nav on scroll.
 * Mobile uses a full-screen slide-down panel rather than a hamburger drawer to
 * give the bakery a more confident, editorial feel on small screens.
 */
export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    // IntersectionObserver against a sentinel element placed at the very top
    // of the body so we never hand-roll a scroll listener.
    const sentinel = document.createElement("div");
    sentinel.style.position = "absolute";
    sentinel.style.top = "0";
    sentinel.style.left = "0";
    sentinel.style.width = "100%";
    sentinel.style.height = "1px";
    sentinel.style.pointerEvents = "none";
    document.body.prepend(sentinel);

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px" },
    );
    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, []);

  React.useEffect(() => {
    if (open) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow,padding] duration-500 ease-out-expo",
          scrolled
            ? "bg-cream/85 backdrop-blur-md border-b border-espresso/[0.06] py-3"
            : "bg-transparent py-5",
        )}
      >
        <div className="container-page flex items-center justify-between">
          <Link
            href="#top"
            className="group flex items-center gap-2.5 text-espresso"
            aria-label="Utica Bakery, home"
          >
            <span
              aria-hidden
              className="grid h-9 w-9 place-items-center rounded-full border border-espresso/15 bg-sugar/60 transition-colors group-hover:border-cherry/40"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M11 4 C 7 6, 7 16, 11 18 C 15 16, 15 6, 11 4 Z"
                  fill="#8E2C3B"
                />
              </svg>
            </span>
            <span className="font-display text-lg leading-none tracking-tight">
              {business.name}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-9 text-[14px] text-espresso/80"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="underline-grow transition-colors hover:text-espresso"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              href="#order"
              size="md"
              variant="primary"
              className="hidden sm:inline-flex"
            >
              Order Ahead
            </Button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full border border-espresso/15 bg-sugar/60 text-espresso transition-colors hover:border-espresso/40 lg:hidden"
            >
              {open ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-40 transition-[opacity,visibility] duration-500 ease-out-expo lg:hidden",
          open ? "opacity-100 visible" : "opacity-0 invisible",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-espresso/30 transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute inset-x-0 top-0 origin-top bg-cream text-espresso transition-transform duration-700 ease-out-expo",
            open ? "translate-y-0" : "-translate-y-full",
          )}
        >
          <div className="container-page pt-24 pb-12">
            <ul className="flex flex-col divide-y divide-espresso/10 border-y border-espresso/10">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5 font-display text-3xl tracking-tight transition-colors hover:text-cherry"
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-xs uppercase tracking-label text-espresso/40">
                      0{i + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <Button href="#order" size="lg" variant="primary" className="w-full">
                Order Ahead
              </Button>
              <Button href={business.phoneHref} size="lg" variant="ghost" className="w-full">
                Call {business.phone}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
