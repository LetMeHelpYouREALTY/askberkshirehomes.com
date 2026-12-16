/**
 * Internal backlink (contextual link) strategy for SEO + GEO topical authority.
 * Anchor text uses localized, descriptive phrases — not generic "click here".
 */

export type InternalLink = {
  href: string;
  label: string;
  /** AEO: why this link helps the reader */
  reason?: string;
};

/** Hub pages that receive links from many spokes */
export const SEO_HUBS = {
  buyers: "/buyers",
  luxury: "/luxury-homes",
  relocation: "/relocation",
  california: "/buyers/california-relocator",
  neighborhoods: "/neighborhoods",
  listings: "/listings",
  faq: "/faq",
  bhhs: "/why-berkshire-hathaway",
  about: "/about",
  contact: "/contact",
  valuation: "/home-valuation",
  fiftyFive: "/55-plus-communities",
} as const;

/** Default links shown on every marketing page */
export const GLOBAL_BACKLINKS: InternalLink[] = [
  {
    href: SEO_HUBS.buyers,
    label: "Home buying questions in Las Vegas",
    reason: "Buyer path + Berkshire Hathaway HomeServices representation",
  },
  {
    href: SEO_HUBS.luxury,
    label: "Luxury homes Las Vegas search",
    reason: "The Ridges, Southern Highlands, and $1M+ inventory",
  },
  {
    href: SEO_HUBS.relocation,
    label: "California & Arizona relocation to Nevada",
    reason: "Cross-state timing and BHHS referrals",
  },
  {
    href: SEO_HUBS.faq,
    label: "Home-finding FAQ with Dr. Jan Duffy",
    reason: "Extractable AEO answers",
  },
  {
    href: SEO_HUBS.bhhs,
    label: "Why hire a Berkshire Hathaway HomeServices agent",
    reason: "Brokerage backing + ethics standards",
  },
];

/** Path-specific contextual backlinks (prefix match, longest wins) */
const CONTEXTUAL_MAP: Array<{ prefix: string; links: InternalLink[] }> = [
  {
    prefix: "/buyers/california-relocator",
    links: [
      { href: "/relocation", label: "Relocation overview: NV vs CA taxes" },
      {
        href: "/neighborhoods/summerlin",
        label: "Summerlin homes for California buyers",
      },
      { href: "/luxury-homes", label: "Luxury inventory after your CA sale" },
    ],
  },
  {
    prefix: "/buyers",
    links: [
      { href: "/listings", label: "Live MLS listings with Dr. Jan Duffy" },
      {
        href: "/buyers/first-time-buyers",
        label: "First-time buyer questions",
      },
      {
        href: "/new-construction",
        label: "New construction buyer representation",
      },
    ],
  },
  {
    prefix: "/luxury-homes",
    links: [
      {
        href: "/neighborhoods/the-ridges",
        label: "The Ridges luxury homes guide",
      },
      {
        href: "/neighborhoods/southern-highlands",
        label: "Southern Highlands estates",
      },
      {
        href: "/buyers/luxury-homes-las-vegas",
        label: "Luxury buyer consultation path",
      },
    ],
  },
  {
    prefix: "/sellers",
    links: [
      { href: "/home-valuation", label: "Free Las Vegas home valuation" },
      { href: "/sellers/downsizing", label: "Downsizing sale questions" },
      { href: "/market-update", label: "Las Vegas market update for sellers" },
    ],
  },
  {
    prefix: "/neighborhoods/",
    links: [
      { href: "/neighborhoods", label: "Compare Las Vegas neighborhoods" },
      { href: "/buyers", label: "Buyer representation in this area" },
      { href: "/listings", label: "Search homes in this price band" },
    ],
  },
  {
    prefix: "/neighborhoods",
    links: [
      {
        href: "/neighborhoods/summerlin",
        label: "Summerlin real estate questions",
      },
      {
        href: "/neighborhoods/henderson",
        label: "Henderson home search guide",
      },
      {
        href: "/neighborhoods/the-ridges",
        label: "The Ridges luxury community",
      },
    ],
  },
  {
    prefix: "/55-plus-communities/",
    links: [
      {
        href: "/55-plus-communities",
        label: "Compare 55+ communities Las Vegas",
      },
      { href: "/sellers/downsizing", label: "Sell before you downsize" },
      { href: "/buyers", label: "55+ buyer consultation" },
    ],
  },
  {
    prefix: "/55-plus-communities",
    links: [
      {
        href: "/55-plus-communities/sun-city-summerlin",
        label: "Sun City Summerlin homes",
      },
      {
        href: "/55-plus-communities/sun-city-anthem",
        label: "Sun City Anthem Henderson",
      },
    ],
  },
  {
    prefix: "/relocation",
    links: [
      {
        href: "/buyers/california-relocator",
        label: "California to Las Vegas buyer path",
      },
      { href: "/market-insights", label: "Las Vegas market insights" },
      { href: "/contact", label: "Schedule relocation consultation" },
    ],
  },
  {
    prefix: "/market-",
    links: [
      { href: "/buyers", label: "Apply market data to your home search" },
      { href: "/home-valuation", label: "Seller pricing with current comps" },
      { href: "/listings", label: "See active inventory now" },
    ],
  },
  {
    prefix: "/",
    links: [
      { href: "/about", label: "About Dr. Jan Duffy, REALTOR®" },
      {
        href: "/contact",
        label: "Contact Berkshire Hathaway HomeServices office",
      },
      { href: "/listings", label: "Search Las Vegas MLS homes" },
    ],
  },
];

/**
 * Returns deduplicated contextual + global backlinks for a pathname (excludes self).
 */
export function getContextualBacklinks(
  pathname: string,
  max = 8,
): InternalLink[] {
  const normalized =
    pathname === ""
      ? "/"
      : pathname.startsWith("/")
        ? pathname
        : `/${pathname}`;
  const sorted = [...CONTEXTUAL_MAP].sort(
    (a, b) => b.prefix.length - a.prefix.length,
  );
  const match = sorted.find((row) =>
    row.prefix === "/" ? normalized === "/" : normalized.startsWith(row.prefix),
  );

  const combined = [...(match?.links ?? []), ...GLOBAL_BACKLINKS];
  const seen = new Set<string>();
  const out: InternalLink[] = [];

  for (const link of combined) {
    if (link.href === normalized) continue;
    if (seen.has(link.href)) continue;
    seen.add(link.href);
    out.push(link);
    if (out.length >= max) break;
  }

  return out;
}
