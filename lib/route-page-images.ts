import { readFileSync } from "fs";
import path from "path";
import { PAGE_IMAGES, type PageImageKey } from "@/lib/page-images";

export type PageImageSlot = "hero" | "section-1" | "section-2" | "section-3";

const PAGES_DIR = path.join(process.cwd(), "public", "Image", "pages");

/** Stable filesystem slug from App Router pathname (e.g. `/neighborhoods/summerlin` → `neighborhoods-summerlin`) */
export function pathnameToImageSlug(pathname: string): string {
  const normalized =
    pathname === "/" || pathname === ""
      ? "home"
      : pathname.replace(/^\//, "").replace(/\//g, "-");
  return normalized.replace(/[^a-zA-Z0-9-]/g, "-").replace(/-+/g, "-");
}

function slotFilename(slot: PageImageSlot): string {
  return `${slot}.jpg`;
}

export function pageImagePublicPath(
  pathname: string,
  slot: PageImageSlot,
): string {
  const slug = pathnameToImageSlug(pathname);
  return `/Image/pages/${slug}/${slotFilename(slot)}`;
}

function fileExists(publicPath: string): boolean {
  const rel = publicPath.replace(/^\//, "");
  const full = path.join(process.cwd(), "public", rel);
  try {
    readFileSync(full);
    return true;
  } catch {
    return false;
  }
}

/** Visual topic hint for image generation scripts / prompts */
export function imagePromptForPath(
  pathname: string,
  slot: PageImageSlot,
): string {
  const slug = pathnameToImageSlug(pathname);
  const base =
    "Photorealistic luxury real estate marketing photo, southwestern Nevada desert light, no people, no text, no logos, fair housing safe (architecture and amenities only).";
  const slotFocus: Record<PageImageSlot, string> = {
    hero: "Wide cinematic exterior or aerial neighborhood establishing shot.",
    "section-1": "Kitchen or great room interior with natural light.",
    "section-2": "Pool patio, desert landscaping, or mountain backdrop.",
    "section-3":
      "Entry, office nook with home-buying paperwork props (no readable text), or garage/courtyard detail.",
  };

  const topic = slug
    .replace(/-/g, " ")
    .replace(/home/, "Las Vegas luxury home search")
    .replace(
      /55 plus communities/,
      "active adult clubhouse and desert community",
    );

  return `${base} Theme: ${topic}. ${slotFocus[slot]}`;
}

function fallbackKey(pathname: string, slot: PageImageSlot): PageImageKey {
  const hash = pathnameToImageSlug(pathname)
    .split("")
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const slotOffset: Record<PageImageSlot, number> = {
    hero: 0,
    "section-1": 1,
    "section-2": 2,
    "section-3": 3,
  };
  const keys: PageImageKey[] = [
    "luxuryExterior",
    "modernInterior",
    "desertEstate",
    "classicHome",
    "services",
    "mission",
    "golfCommunity",
  ];
  return keys[(hash + slotOffset[slot]) % keys.length]!;
}

export function getPageImage(
  pathname: string,
  slot: PageImageSlot,
): { src: string; alt: string } {
  const publicPath = pageImagePublicPath(pathname, slot);
  if (fileExists(publicPath)) {
    const label = pathnameToImageSlug(pathname).replace(/-/g, " ");
    const slotLabel =
      slot === "hero"
        ? "Las Vegas area luxury home"
        : slot === "section-1"
          ? "interior"
          : slot === "section-2"
            ? "outdoor living"
            : "home detail";
    return {
      src: publicPath,
      alt: `${label} ${slotLabel} — ask home-finding questions with Dr. Jan Duffy, Berkshire Hathaway HomeServices`,
    };
  }

  const fallback = PAGE_IMAGES[fallbackKey(pathname, slot)];
  return { src: fallback.src, alt: fallback.alt };
}

/** Ensures output directory exists for generators */
export function pageImageDiskDir(pathname: string): string {
  const slug = pathnameToImageSlug(pathname);
  return path.join(PAGES_DIR, slug);
}
