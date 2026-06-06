"use client";

import * as React from "react";
import { gsap } from "gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Very short intro under one second. Cream background, small wordmark fades
 * in and dust-reveals out. No-op under prefers-reduced-motion.
 *
 * Sits as a fixed overlay that animates itself out and then sets display:none
 * via callback so it never traps focus or pointer events.
 */
export function Preloader() {
  const reduced = usePrefersReducedMotion();
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const markRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const overlay = overlayRef.current;
    const mark = markRef.current;
    if (!overlay || !mark) return;

    if (reduced) {
      overlay.style.display = "none";
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (overlay) overlay.style.display = "none";
      },
    });

    tl.fromTo(
      mark,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
    )
      .to(mark, { opacity: 0, y: -10, duration: 0.4, ease: "power2.in" }, "+=0.25")
      .to(
        overlay,
        {
          yPercent: -100,
          duration: 0.9,
          ease: "expo.inOut",
        },
        "<",
      );

    return () => {
      tl.kill();
    };
  }, [reduced]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-cream"
    >
      <div ref={markRef} className="flex items-center gap-3">
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <circle cx="11" cy="11" r="10" stroke="#8E2C3B" strokeWidth="1.2" />
          <path
            d="M11 4 C 7 6, 7 16, 11 18 C 15 16, 15 6, 11 4 Z"
            fill="#8E2C3B"
            opacity="0.85"
          />
        </svg>
        <span className="font-display text-xl tracking-tight text-espresso">
          Utica Bakery
        </span>
      </div>
    </div>
  );
}
