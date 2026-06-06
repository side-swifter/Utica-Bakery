"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { clipReveal, parallax } from "@/lib/animations";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  parallaxAmount?: number;
  fill?: boolean;
  /** Optional. Reveal direction for the clip animation. Defaults to up. */
  direction?: "up" | "down" | "left" | "right";
}

/**
 * Image with a clip-path reveal on scroll and an optional gentle parallax.
 * Falls back gracefully under prefers-reduced-motion (revealed instantly).
 */
export function ImageReveal({
  src,
  alt,
  className,
  imageClassName,
  sizes = "100vw",
  priority = false,
  parallaxAmount = 0,
  fill = true,
  direction = "up",
}: ImageRevealProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const imgRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    const cleanups: Array<() => void> = [];

    const reveal = clipReveal(wrap, { direction });
    if (reveal?.scrollTrigger) cleanups.push(() => reveal.scrollTrigger?.kill());

    if (parallaxAmount !== 0) {
      const px = parallax(img, { to: parallaxAmount, trigger: wrap });
      if (px?.scrollTrigger) cleanups.push(() => px.scrollTrigger?.kill());
    }

    return () => cleanups.forEach((fn) => fn());
  }, [direction, parallaxAmount]);

  return (
    <div
      ref={wrapRef}
      className={cn("relative overflow-hidden bg-flour/40", className)}
      style={{ clipPath: "inset(100% 0% 0% 0%)" }}
    >
      <div ref={imgRef} className="absolute inset-[-6%]">
        {fill ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={cn("object-cover", imageClassName)}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={2000}
            sizes={sizes}
            priority={priority}
            className={cn("h-full w-full object-cover", imageClassName)}
          />
        )}
      </div>
    </div>
  );
}
