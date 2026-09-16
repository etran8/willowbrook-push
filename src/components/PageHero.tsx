import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-brand-100 bg-brand-50">
      <Container className="py-14 sm:py-20">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-600">
              {eyebrow}
            </p>
          )}
          <h1 className="text-balance text-4xl font-bold sm:text-5xl">{title}</h1>
          {description && (
            <p className="mt-4 text-balance text-lg text-brand-700">{description}</p>
          )}
          {children}
        </div>
      </Container>
    </div>
  );
}
