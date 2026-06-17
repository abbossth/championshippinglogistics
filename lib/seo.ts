import { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/site";

export function generateMetadata({
  title,
  description,
  path = "",
  image,
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${SITE_CONFIG.url}${path}`;
  const ogImage = image || `${SITE_CONFIG.url}/og-default.jpg`;
  const fullTitle = path === "" ? `${title} | ${SITE_CONFIG.shortName}` : `${title} | ${SITE_CONFIG.name}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_CONFIG.url),
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_CONFIG.name,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    keywords: [
      "auto transport",
      "car shipping",
      "vehicle transport",
      "auto transport broker",
      "car transport service",
      "vehicle shipping",
      "enclosed car transport",
      "open car transport",
      "nationwide auto transport",
      "Champion Shipping Logistics",
    ],
  };
}
