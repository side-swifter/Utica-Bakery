"use client";

import { useLenis } from "@/hooks/useLenis";

/**
 * Mounted once at the app root inside layout.tsx. The hook owns its own
 * setup/teardown and is a no-op under prefers-reduced-motion.
 */
export function SmoothScroll() {
  useLenis();
  return null;
}
