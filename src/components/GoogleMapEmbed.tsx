import { practice } from "@/lib/site-data";

export function GoogleMapEmbed({ className }: { className?: string }) {
  return (
    <div className={className}>
      <iframe
        title={`Map showing the location of ${practice.name}`}
        src={practice.mapsEmbedSrc}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: 320 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full rounded-2xl"
      />
    </div>
  );
}
