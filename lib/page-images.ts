/**
 * Section/page imagery mapped to content themes.
 * Uses local assets in /public/Image so CSP and next/image stay simple.
 */
export const PAGE_IMAGES = {
  luxuryExterior: {
    src: "/Image/hero_bg_1.jpg",
    alt: "Luxury Las Vegas home exterior at dusk with desert mountain backdrop",
  },
  modernInterior: {
    src: "/Image/hero_bg_2.jpg",
    alt: "Modern luxury living room with floor-to-ceiling windows in Southern Nevada",
  },
  desertEstate: {
    src: "/Image/hero_bg_3.jpg",
    alt: "Desert luxury estate with pool and mountain views near Las Vegas",
  },
  classicHome: {
    src: "/Image/house.jpeg",
    alt: "Upscale single-family home ready for buyers touring with a Berkshire Hathaway HomeServices agent",
  },
  agentPortrait: {
    src: "/Image/agent1.jpg",
    alt: "Dr. Jan Duffy, Berkshire Hathaway HomeServices Nevada Properties REALTOR®",
  },
  mission: {
    src: "/Image/mission.webp",
    alt: "Client consultation focused on finding the right home in Las Vegas",
  },
  services: {
    src: "/Image/services.webp",
    alt: "Luxury real estate services for Nevada, California, and Arizona home searches",
  },
  story: {
    src: "/Image/story.png",
    alt: "Dr. Jan Duffy guiding buyers through Berkshire Hathaway HomeServices representation",
  },
  golfCommunity: {
    src: "/Image/hero_bg_3.jpg",
    alt: "Las Vegas area golf-course community and desert landscaping",
  },
  communityLifestyle: {
    src: "/Image/pages/55-plus-communities/section-2.jpg",
    alt: "Active-adult community clubhouse and desert landscaping in Southern Nevada",
  },
} as const;

export type PageImageKey = keyof typeof PAGE_IMAGES;

const SECTION_ROTATION: PageImageKey[] = [
  "luxuryExterior",
  "modernInterior",
  "desertEstate",
  "classicHome",
  "agentPortrait",
  "services",
];

export function sectionImageKeyForIndex(index: number): PageImageKey {
  return SECTION_ROTATION[index % SECTION_ROTATION.length]!;
}

/** Default hero image rotation by route theme */
export function heroImageForPath(
  path: string,
): (typeof PAGE_IMAGES)[PageImageKey] {
  if (path.includes("about") || path.includes("why-berkshire")) {
    return PAGE_IMAGES.agentPortrait;
  }
  if (path.includes("seller") || path.includes("valuation")) {
    return PAGE_IMAGES.classicHome;
  }
  if (path.includes("luxury") || path.includes("ridges")) {
    return PAGE_IMAGES.desertEstate;
  }
  if (
    path.includes("relocation") ||
    path.includes("california") ||
    path.includes("buyer")
  ) {
    return PAGE_IMAGES.modernInterior;
  }
  if (path.includes("55-plus") || path.includes("neighborhood")) {
    return PAGE_IMAGES.services;
  }
  return PAGE_IMAGES.luxuryExterior;
}
