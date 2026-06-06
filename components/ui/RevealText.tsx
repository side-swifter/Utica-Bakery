"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  children: string;
  className?: string;
  splitBy?: "line" | "word";
}

/**
 * Wraps each line (or each word) of a string in a mask + inner span so a
 * downstream GSAP staggerText() call can lift them into view.
 *
 * If JS never runs, the text is visible by default because the mask only
 * hides translated content (the span starts at translateY(0) until GSAP
 * sets the initial off-screen state).
 *
 * Pass a string with \n to control line breaks for `splitBy="line"`.
 */
export function RevealText({
  as: Tag = "h2",
  children,
  className,
  splitBy = "line",
}: RevealTextProps) {
  const tokens = React.useMemo(() => {
    if (splitBy === "word") {
      return children.split(/(\s+)/).map((t) => t);
    }
    return children.split(/\n/).map((t) => t);
  }, [children, splitBy]);

  return (
    // The wrapper carries a data attribute the parent section can query to
    // run staggerText() on its descendants. We intentionally don't import GSAP
    // here so the component stays cheap and parent owns animation lifecycle.
    <Tag
      data-reveal-text
      className={cn(splitBy === "word" && "block", className)}
    >
      {tokens.map((token, i) =>
        token.trim() === "" ? (
          <React.Fragment key={i}>{token}</React.Fragment>
        ) : (
          <span key={i} className="mask-line">
            <span>{token}</span>
          </span>
        ),
      )}
    </Tag>
  );
}
