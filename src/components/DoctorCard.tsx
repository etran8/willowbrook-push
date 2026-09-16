import Image from "next/image";
import type { Doctor } from "@/lib/site-data";

export function DoctorCard({ doctor, priority = false }: { doctor: Doctor; priority?: boolean }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-soft">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-100">
        <Image
          src={doctor.photo}
          alt={`Portrait of ${doctor.name}, ${doctor.role} at Willowbrook Family Dental`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-brand-950">
          {doctor.name}, {doctor.credentials}
        </h3>
        <p className="text-sm font-semibold text-brand-600">{doctor.role}</p>
        <p className="mt-3 flex-1 text-sm text-brand-700">{doctor.bio}</p>
        <div className="mt-4 border-t border-brand-100 pt-4">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-brand-500">
            Education
          </h4>
          <ul className="mt-1.5 space-y-1 text-sm text-brand-700">
            {doctor.education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
