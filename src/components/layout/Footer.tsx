import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { practice, officeHours, services, navLinks } from "@/lib/site-data";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";

export function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-100">
      <Container className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm text-brand-300">{practice.tagline}</p>
          <div className="mt-5 flex gap-3">
            <a
              href={practice.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Willowbrook Family Dental on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 hover:bg-brand-800"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={practice.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Willowbrook Family Dental on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 hover:bg-brand-800"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            Services
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="hover:text-white">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            Visit Us
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a href={practice.mapsLinkHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {practice.address.line1}, {practice.address.line2}
                <br />
                {practice.address.city}, {practice.address.state} {practice.address.zip}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a href={practice.phoneHref} className="hover:text-white">
                {practice.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a href={`mailto:${practice.email}`} className="hover:text-white">
                {practice.email}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-xs text-brand-400">
            {officeHours[0].day}–{officeHours[3].day}: {officeHours[0].hours}
            <br />
            {officeHours[4].day}: {officeHours[4].hours}
          </p>
        </div>
      </Container>

      <div className="border-t border-brand-900">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-brand-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {practice.name}. All rights reserved.
          </p>
          <p>
            Website design is a portfolio demonstration project.{" "}
            <Link href="/contact" className="underline hover:text-white">
              Contact us
            </Link>
          </p>
        </Container>
      </div>
    </footer>
  );
}
