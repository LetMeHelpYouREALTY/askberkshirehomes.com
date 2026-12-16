import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";
import { siteConfig } from "@/lib/site-config";
import { openGraphFields, twitterCardFields } from "@/lib/share-metadata";
import { pageThemeDescription } from "@/lib/site-theme";

/** Self-referencing canonical + og:url for a path on askberkshirehomes.com */
export function pageMetadata({
  path,
  title,
  description,
  keywords,
}: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
}): Metadata {
  const base = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonical = normalizedPath === "/" ? base : `${base}${normalizedPath}`;
  const fullDescription = pageThemeDescription(description);

  return {
    title,
    description: fullDescription,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    openGraph: openGraphFields({
      title,
      description: fullDescription,
      url: canonical,
      siteName: `${siteConfig.name} · Dr. Jan Duffy`,
    }),
    twitter: twitterCardFields(title, fullDescription),
  };
}

export function canonicalForPath(pathname: string): string {
  const base = getSiteUrl();
  if (!pathname || pathname === "/") {
    return base;
  }
  return `${base}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}
