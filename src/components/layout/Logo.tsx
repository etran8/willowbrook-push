import Link from "next/link";
import { clsx } from "clsx";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      className={clsx(
        "inline-flex items-center gap-2.5 text-lg font-bold tracking-tight",
        variant === "dark" ? "text-brand-950" : "text-white"
      )}
    >
      <span
        className={clsx(
          "flex h-9 w-9 items-center justify-center rounded-full text-base",
          variant === "dark" ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-900"
        )}
        aria-hidden="true"
      >
        W
      </span>
      <span className="font-serif">
        Willowbrook <span className="font-sans font-normal">Family Dental</span>
      </span>
    </Link>
  );
}
