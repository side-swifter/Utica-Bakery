"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-sans font-medium tracking-tight transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-out-expo active:translate-y-[1px] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-cherry-300 text-sugar hover:bg-cherry-400 shadow-warm hover:shadow-warm-lg",
  secondary:
    "bg-espresso text-sugar hover:bg-espresso-500 shadow-warm hover:shadow-warm-lg",
  ghost:
    "bg-transparent text-espresso border border-espresso/20 hover:border-espresso/60 hover:bg-espresso/[0.04]",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm rounded-full",
  lg: "h-14 px-7 text-[15px] rounded-full",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  trailing?: React.ReactNode;
  leading?: React.ReactNode;
}

type AnchorProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonComponentProps = AnchorProps | ButtonProps;

function Inner({
  children,
  leading,
  trailing,
}: {
  children: React.ReactNode;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}) {
  return (
    <>
      {leading && <span className="-ml-0.5 grid place-items-center">{leading}</span>}
      <span className="leading-none">{children}</span>
      {trailing && (
        <span className="-mr-0.5 grid place-items-center transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5">
          {trailing}
        </span>
      )}
    </>
  );
}

export function Button(props: ButtonComponentProps) {
  if ("href" in props && props.href) {
    const {
      href,
      variant = "primary",
      size = "md",
      className,
      children,
      leading,
      trailing,
      ...rest
    } = props as AnchorProps;
    const classes = cn(base, variants[variant], sizes[size], className);
    const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (isExternal) {
      return (
        <a
          className={classes}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          <Inner leading={leading} trailing={trailing}>
            {children}
          </Inner>
        </a>
      );
    }
    return (
      <Link
        className={classes}
        href={href}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        <Inner leading={leading} trailing={trailing}>
          {children}
        </Inner>
      </Link>
    );
  }

  const {
    variant = "primary",
    size = "md",
    className,
    children,
    leading,
    trailing,
    ...rest
  } = props as ButtonProps;
  const classes = cn(base, variants[variant], sizes[size], className);

  return (
    <button
      className={classes}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      <Inner leading={leading} trailing={trailing}>
        {children}
      </Inner>
    </button>
  );
}
