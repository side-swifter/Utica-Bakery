import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  tone?: "espresso" | "cream";
}

/**
 * Small uppercase label that sits above a section heading.
 *
 * Use sparingly. Per the project's design discipline, we hold these to about
 * one label per three sections so the page does not feel templated.
 */
export function SectionLabel({ children, className, tone = "espresso" }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-[11px] uppercase tracking-label font-medium",
        tone === "espresso" ? "text-espresso/55" : "text-sugar/70",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-px w-8",
          tone === "espresso" ? "bg-espresso/30" : "bg-sugar/40",
        )}
      />
      {children}
    </span>
  );
}
