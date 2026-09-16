import { officeHours } from "@/lib/site-data";
import { clsx } from "clsx";

export function OfficeHoursList({ compact = false }: { compact?: boolean }) {
  return (
    <dl className={clsx("divide-y divide-brand-100", compact && "text-sm")}>
      {officeHours.map((row) => (
        <div key={row.day} className="flex items-center justify-between py-2">
          <dt className="font-medium text-brand-950">{row.day}</dt>
          <dd className="text-brand-700">{row.hours}</dd>
        </div>
      ))}
    </dl>
  );
}
