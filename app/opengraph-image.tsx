import { buildEngagementOgImage, ogSize } from "@/lib/og-engagement-image";

export const alt =
  "Ask the right home-finding questions with Dr. Jan Duffy — Berkshire Hathaway HomeServices";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return buildEngagementOgImage();
}
