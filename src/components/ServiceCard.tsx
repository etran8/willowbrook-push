import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/site-data";
import { ServiceIcon } from "@/components/ServiceIcon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col rounded-2xl border border-brand-100 bg-white p-7 shadow-soft transition-shadow hover:shadow-card"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
        <ServiceIcon icon={service.icon} className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-brand-950">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm text-brand-700">{service.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 group-hover:text-coral-700">
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
