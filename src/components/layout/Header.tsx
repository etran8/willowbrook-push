"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { clsx } from "clsx";
import { navLinks, practice } from "@/lib/site-data";
import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              if (link.children) {
                return (
                  <li key={link.href} className="relative" ref={servicesRef}>
                    <button
                      type="button"
                      className={clsx(
                        "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium hover:bg-brand-50",
                        isActive || pathname.startsWith("/services")
                          ? "text-brand-700"
                          : "text-brand-950"
                      )}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesOpen((v) => !v)}
                    >
                      {link.label}
                      <ChevronDown
                        className={clsx("h-3.5 w-3.5 transition-transform", servicesOpen && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                    {servicesOpen && (
                      <div className="absolute left-0 top-full z-20 mt-2 w-64 rounded-2xl border border-brand-100 bg-white p-2 shadow-card">
                        <Link
                          href="/services"
                          className="block rounded-xl px-3 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                        >
                          All Services
                        </Link>
                        <div className="my-1 border-t border-brand-100" />
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-xl px-3 py-2 text-sm text-brand-950 hover:bg-brand-50"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              }
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={clsx(
                      "block rounded-full px-3.5 py-2 text-sm font-medium hover:bg-brand-50",
                      isActive ? "text-brand-700" : "text-brand-950"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={practice.phoneHref}
            className="flex items-center gap-1.5 text-sm font-semibold text-brand-900"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {practice.phone}
          </a>
          <ButtonLink href="/contact#request-appointment" variant="primary">
            Schedule an Appointment
          </ButtonLink>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-brand-950 hover:bg-brand-50 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="border-t border-brand-100 bg-white lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-lg px-2 py-3 text-base font-medium text-brand-950 hover:bg-brand-50"
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="ml-3 flex flex-col border-l border-brand-100 pl-3">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="rounded-lg px-2 py-2.5 text-sm text-brand-700 hover:bg-brand-50"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 flex flex-col gap-3 border-t border-brand-100 pt-4">
              <a
                href={practice.phoneHref}
                className="flex items-center justify-center gap-1.5 text-sm font-semibold text-brand-900"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {practice.phone}
              </a>
              <ButtonLink href="/contact#request-appointment" variant="primary" className="w-full">
                Schedule an Appointment
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
