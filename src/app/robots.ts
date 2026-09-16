import type { MetadataRoute } from "next";
import { practice } from "@/lib/site-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${practice.domain}/sitemap.xml`,
    host: practice.domain,
  };
}
