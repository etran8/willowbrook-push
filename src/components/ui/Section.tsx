import { clsx } from "clsx";
import type { HTMLAttributes } from "react";
import { Container } from "./Container";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  containerClassName?: string;
  as?: "section" | "div";
}

export function Section({
  className,
  containerClassName,
  children,
  as = "section",
  ...props
}: SectionProps) {
  const Tag = as;
  return (
    <Tag className={clsx("py-16 sm:py-20", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </Tag>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
}: {
  children: React.ReactNode;
  /** Use "light" inside a dark-background Section (e.g. `bg-brand-950`) —
   * the default "dark" color is a teal that's too low-contrast against a
   * dark background to read. */
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={clsx(
        "mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider",
        tone === "light" ? "text-brand-200" : "text-brand-600"
      )}
    >
      {children}
    </p>
  );
}
