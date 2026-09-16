import { clsx } from "clsx";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  // coral-700 (not the brighter coral-500 accent) so white button text clears
  // WCAG AA contrast (~6:1) rather than the ~3.4:1 coral-500 would give.
  primary: "bg-coral-700 text-white hover:bg-coral-800",
  secondary: "bg-brand-900 text-white hover:bg-brand-800",
  outline: "border-2 border-brand-900 text-brand-900 hover:bg-brand-900 hover:text-white",
  ghost: "text-brand-900 hover:bg-brand-100",
  white: "bg-white text-brand-900 hover:bg-brand-50",
};

type Variant = keyof typeof variants;

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; variant?: Variant }) {
  const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  if (isExternal) {
    return (
      <a href={href} className={clsx(base, variants[variant], className)} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={clsx(base, variants[variant], className)} {...props}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={clsx(base, variants[variant], className)} {...props} />;
}
