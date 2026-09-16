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

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600">
      {children}
    </p>
  );
}
