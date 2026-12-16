import type { Metadata } from "next";

export const OG_IMAGE_PATH = "/opengraph-image";
export const TWITTER_IMAGE_PATH = "/twitter-image";

export const ogImageAlt =
  "Ask the right home-finding questions with Dr. Jan Duffy — Berkshire Hathaway HomeServices Las Vegas, Nevada, California, and Arizona";

/** Open Graph + Twitter image fields for metadataBase-relative URLs */
export function shareImages(): NonNullable<Metadata["openGraph"]>["images"] {
  return [
    {
      url: OG_IMAGE_PATH,
      width: 1200,
      height: 630,
      alt: ogImageAlt,
      type: "image/png",
    },
  ];
}

export function twitterCardFields(
  title: string,
  description: string,
): NonNullable<Metadata["twitter"]> {
  return {
    card: "summary_large_image",
    title,
    description,
    images: [TWITTER_IMAGE_PATH],
  };
}

export function openGraphFields({
  title,
  description,
  url,
  siteName,
}: {
  title: string;
  description: string;
  url: string;
  siteName: string;
}): NonNullable<Metadata["openGraph"]> {
  return {
    title,
    description,
    url,
    siteName,
    type: "website",
    locale: "en_US",
    images: shareImages(),
  };
}
