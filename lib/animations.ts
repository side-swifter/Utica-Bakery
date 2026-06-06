/**
 * Reusable GSAP animation helpers for Utica Bakery.
 *
 * Conventions:
 *  - All helpers register ScrollTrigger if not already registered.
 *  - All helpers expect to be called inside a useEffect with the matching
 *    cleanup return (gsap.context().revert()).
 *  - Each respects prefers-reduced-motion by checking the matchMedia query.
 *  - Easings are tuned for editorial restraint: long, slow, smooth.
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
export function ensureScrollTrigger() {
  if (typeof window === "undefined") return;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export const EASE = {
  outExpo: "expo.out",
  outQuart: "quart.out",
  inOutSine: "sine.inOut",
  smooth: "power3.out",
} as const;

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface FadeUpOptions {
  delay?: number;
  duration?: number;
  y?: number;
  stagger?: number;
  start?: string;
  once?: boolean;
}

export function fadeUp(
  targets: gsap.TweenTarget,
  opts: FadeUpOptions = {},
): gsap.core.Tween | undefined {
  ensureScrollTrigger();
  if (prefersReducedMotion()) {
    gsap.set(targets, { opacity: 1, y: 0 });
    return undefined;
  }
  const {
    delay = 0,
    duration = 1.1,
    y = 32,
    stagger = 0,
    start = "top 85%",
    once = true,
  } = opts;
  return gsap.from(targets, {
    opacity: 0,
    y,
    duration,
    delay,
    stagger,
    ease: EASE.outExpo,
    scrollTrigger: {
      trigger: targets as Element,
      start,
      once,
    },
  });
}

interface ClipRevealOptions {
  delay?: number;
  duration?: number;
  start?: string;
  direction?: "left" | "right" | "up" | "down";
}

export function clipReveal(
  targets: gsap.TweenTarget,
  opts: ClipRevealOptions = {},
): gsap.core.Tween | undefined {
  ensureScrollTrigger();
  if (prefersReducedMotion()) {
    gsap.set(targets, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
    return undefined;
  }
  const { delay = 0, duration = 1.4, start = "top 80%", direction = "up" } = opts;
  const from = {
    up: "inset(100% 0% 0% 0%)",
    down: "inset(0% 0% 100% 0%)",
    left: "inset(0% 100% 0% 0%)",
    right: "inset(0% 0% 0% 100%)",
  }[direction];

  return gsap.fromTo(
    targets,
    { clipPath: from, opacity: 1 },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration,
      delay,
      ease: EASE.outExpo,
      scrollTrigger: {
        trigger: targets as Element,
        start,
        once: true,
      },
    },
  );
}

interface StaggerTextOptions {
  delay?: number;
  duration?: number;
  start?: string;
  stagger?: number;
}

/**
 * Reveals text whose inner spans were prepared by the RevealText component.
 * The wrapping element should have data-reveal-text and its children should
 * have the mask-line class with an inner <span>.
 */
export function staggerText(
  trigger: Element,
  opts: StaggerTextOptions = {},
): gsap.core.Tween | undefined {
  ensureScrollTrigger();
  const targets = trigger.querySelectorAll(".mask-line > span");
  if (!targets.length) return undefined;

  if (prefersReducedMotion()) {
    gsap.set(targets, { yPercent: 0, opacity: 1 });
    return undefined;
  }

  const { delay = 0, duration = 1.1, start = "top 88%", stagger = 0.08 } = opts;

  return gsap.fromTo(
    targets,
    { yPercent: 110, opacity: 1 },
    {
      yPercent: 0,
      duration,
      delay,
      stagger,
      ease: EASE.outExpo,
      scrollTrigger: {
        trigger,
        start,
        once: true,
      },
    },
  );
}

interface ParallaxOptions {
  from?: number;
  to?: number;
  trigger?: Element;
  scrub?: number | boolean;
}

export function parallax(
  target: Element,
  opts: ParallaxOptions = {},
): gsap.core.Tween | undefined {
  ensureScrollTrigger();
  if (prefersReducedMotion()) return undefined;

  const { from = 0, to = -80, trigger, scrub = 1 } = opts;
  return gsap.fromTo(
    target,
    { yPercent: from },
    {
      yPercent: to / 10,
      ease: "none",
      scrollTrigger: {
        trigger: trigger ?? target,
        start: "top bottom",
        end: "bottom top",
        scrub,
      },
    },
  );
}

/** Wraps a setup function in a GSAP context that returns a clean unmount fn. */
export function withContext(
  scope: Element | null,
  setup: () => void,
): () => void {
  if (!scope) return () => {};
  const ctx = gsap.context(setup, scope);
  return () => ctx.revert();
}
