import { Clock, MapPin, Phone } from "lucide-react";
import { practice } from "@/lib/site-data";

export function TopBar() {
  return (
    <div className="hidden bg-brand-950 text-brand-50 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <a
            href={practice.phoneHref}
            className="flex items-center gap-1.5 hover:text-white"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {practice.phone}
          </a>
          <a
            href={practice.mapsLinkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-white"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {practice.address.line1}, {practice.address.city}, {practice.address.state}
          </a>
          <span className="flex items-center gap-1.5 text-brand-200">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Mon–Thu 8–5 · Fri 8–2
          </span>
        </div>
        <a
          href={practice.emergencyPhoneHref}
          className="flex items-center gap-1.5 font-semibold text-coral-300 hover:text-coral-200"
        >
          Dental Emergency? Call {practice.emergencyPhone}
        </a>
      </div>
    </div>
  );
}
