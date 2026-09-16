import type { Metadata } from "next";
import { practice } from "./site-data";

interface PageMetaOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

const defaultOgImage = "/opengraph-image";

export function pageMetadata({
  title,
  description,
  path = "",
  image = defaultOgImage,
  noIndex = false,
}: PageMetaOptions): Metadata {
  const url = `${practice.domain}${path}`;
  const fullTitle = path === "" ? title : `${title} | ${practice.name}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: practice.name,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
