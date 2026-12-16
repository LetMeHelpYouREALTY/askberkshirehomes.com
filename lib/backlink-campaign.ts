/**
 * External backlink campaign — askberkshirehomes.com
 * Grounded in GSC exports 2026-12-16: zero samples in “Latest links”; 8 URLs in 404 drilldown.
 * Phone on public CTAs: (702) 842-1192 · Agent: Dr. Jan Duffy, BHHS Nevada Properties.
 */

import { SEO_HUBS } from "@/lib/backlinks";

export const CAMPAIGN_BASE_URL = "https://www.askberkshirehomes.com";

/** Pages that should receive the first wave of external links (money + AEO) */
export const LINK_PRIORITY_PAGES: Array<{
  path: string;
  pillar: string;
  suggestedAnchors: string[];
  utmCampaign: string;
}> = [
  {
    path: SEO_HUBS.buyers,
    pillar: "Buyer intent",
    suggestedAnchors: [
      "Las Vegas home buying questions",
      "Berkshire Hathaway HomeServices buyer agent",
    ],
    utmCampaign: "buyer_hub",
  },
  {
    path: SEO_HUBS.california,
    pillar: "Relocation",
    suggestedAnchors: [
      "California to Las Vegas relocation realtor",
      "moving from California to Nevada homes",
    ],
    utmCampaign: "ca_reloc",
  },
  {
    path: SEO_HUBS.luxury,
    pillar: "Luxury",
    suggestedAnchors: [
      "luxury homes Las Vegas",
      "Summerlin and Southern Highlands estates",
    ],
    utmCampaign: "luxury_search",
  },
  {
    path: SEO_HUBS.listings,
    pillar: "IDX / MLS",
    suggestedAnchors: ["Las Vegas MLS home search", "Dr. Jan Duffy listings"],
    utmCampaign: "mls_listings",
  },
  {
    path: SEO_HUBS.fiftyFive,
    pillar: "55+",
    suggestedAnchors: [
      "55+ communities Las Vegas",
      "Sun City Summerlin homes for sale",
    ],
    utmCampaign: "active_adult",
  },
  {
    path: "/neighborhoods/the-ridges",
    pillar: "Hyperlocal",
    suggestedAnchors: [
      "The Ridges Summerlin real estate",
      "luxury homes in The Ridges",
    ],
    utmCampaign: "the_ridges",
  },
  {
    path: SEO_HUBS.faq,
    pillar: "AEO",
    suggestedAnchors: [
      "Las Vegas home buying FAQ",
      "questions before hiring a Realtor in Nevada",
    ],
    utmCampaign: "faq_aeo",
  },
  {
    path: SEO_HUBS.contact,
    pillar: "Conversion",
    suggestedAnchors: [
      "schedule buyer consultation Las Vegas",
      "contact Dr. Jan Duffy REALTOR",
    ],
    utmCampaign: "contact_cta",
  },
];

/** GSC 404 URLs → reclaim inbound equity after redirects (see next.config.js) */
export const GSC_404_RECLAIM_PATHS = [
  "/communities/trilogy-summerlin",
  "/communities/heritage-stonebridge",
  "/communities/the-ridges",
  "/communities/the-summit",
  "/divorce-real-estate",
] as const;

export type OutreachChannel =
  | "gbp_post"
  | "gbp_description"
  | "bhhs_agent_bio"
  | "realscout_profile"
  | "youtube_description"
  | "guest_post"
  | "podcast_show_notes"
  | "local_association"
  | "relo_partner"
  | "citation_nap";

export const CHANNEL_PLAYBOOK: Record<
  OutreachChannel,
  { cadence: string; action: string; defaultMedium: string }
> = {
  gbp_post: {
    cadence: "Weekly",
    action:
      "One post → one priority URL with localized anchor (rotate pillars).",
    defaultMedium: "gbp",
  },
  gbp_description: {
    cadence: "Once / audit quarterly",
    action:
      "Website field = www; description links to /buyers and /luxury-homes (plain URLs).",
    defaultMedium: "gbp",
  },
  bhhs_agent_bio: {
    cadence: "Once + after merges",
    action:
      "Office/agent bio → https://www.askberkshirehomes.com/contact?utm_source=bhhs",
    defaultMedium: "referral",
  },
  realscout_profile: {
    cadence: "Once",
    action:
      "Client portal / shared search footer → /listings with agent attribution.",
    defaultMedium: "idx",
  },
  youtube_description: {
    cadence: "Per video",
    action: "First line: money page + Calendly/contact; use trackBacklinkUrl.",
    defaultMedium: "social",
  },
  guest_post: {
    cadence: "2× / month target",
    action:
      "One contextual link per article; relo + luxury angles for CA/AZ pubs.",
    defaultMedium: "content",
  },
  podcast_show_notes: {
    cadence: "Per episode",
    action:
      "Single deep link to matching pillar (relo → /buyers/california-relocator).",
    defaultMedium: "podcast",
  },
  local_association: {
    cadence: "Quarterly",
    action:
      "NVAR / local board directory — NAP + one link to /about or /why-berkshire-hathaway.",
    defaultMedium: "directory",
  },
  relo_partner: {
    cadence: "Ongoing",
    action:
      "Mortgage, CPA, estate attorney reciprocal links → /relocation only.",
    defaultMedium: "partner",
  },
  citation_nap: {
    cadence: "Monthly audit",
    action:
      "Yelp, Realtor.com, Zillow PA — identical NAP; one link to homepage or /contact.",
    defaultMedium: "citation",
  },
};

/** 12-week sprint when GSC shows no external links yet */
export const CAMPAIGN_SPRINT_WEEKS: Array<{
  week: number;
  focus: string;
  deliverables: string[];
}> = [
  {
    week: 1,
    focus: "Reclaim + measure",
    deliverables: [
      "Deploy 301 map for GSC 404 community URLs",
      "Baseline: GSC Links + Coverage export",
      "Fix PageSpeed lab issues on homepage (LCP images, font display)",
    ],
  },
  {
    week: 2,
    focus: "Owned properties",
    deliverables: [
      "GBP: 4 posts → buyers, luxury, 55+, FAQ",
      "BHHS + RealScout bios updated with tracked URLs",
      "Citation audit (top 10 directories)",
    ],
  },
  {
    week: 3,
    focus: "Relocation",
    deliverables: [
      "Guest post pitch: CA → NV (link to /buyers/california-relocator)",
      "Partner email: CPA + lender → /relocation",
    ],
  },
  {
    week: 4,
    focus: "Luxury hyperlocal",
    deliverables: [
      "The Ridges + Southern Highlands outreach (local lifestyle blogs)",
      "YouTube / short video description links → /luxury-homes",
    ],
  },
  {
    week: 5,
    focus: "55+",
    deliverables: [
      "Trilogy + Sun City Summerlin anchors on senior lifestyle sites",
      "Internal links already live; earn 2 external refs to /55-plus-communities",
    ],
  },
  {
    week: 6,
    focus: "AEO",
    deliverables: [
      "Pitch FAQ snippets to local news re: market (link /faq)",
      "llms.txt + robots AI allowlist already on site — verify crawl in logs",
    ],
  },
  {
    week: 7,
    focus: "Seller equity",
    deliverables: [
      "Divorce/downsizing partners → /sellers/divorce-probate (replaces old /divorce-real-estate)",
      "Home valuation CTA on partner pages → /home-valuation",
    ],
  },
  {
    week: 8,
    focus: "Refresh",
    deliverables: [
      "Re-export GSC Latest links — target ≥5 linking sites",
      "Disavow only if spam appears (unlikely at this stage)",
    ],
  },
  {
    week: 9,
    focus: "Repeat pillars",
    deliverables: ["Second GBP cycle", "Second guest post (luxury or relo)"],
  },
  {
    week: 10,
    focus: "Neighborhood cluster",
    deliverables: [
      "3 neighborhood pages earn 1 external link each (Summerlin, Henderson, The Ridges)",
    ],
  },
  {
    week: 11,
    focus: "PR / community",
    deliverables: [
      "Local charity / market report PR — link to /market-insights",
    ],
  },
  {
    week: 12,
    focus: "Scorecard",
    deliverables: [
      "KPI review (below)",
      "Queue next quarter targets from Search Console",
    ],
  },
];

export const CAMPAIGN_KPIS = {
  linkingDomains: { baseline: 0, target12Week: 15, source: "GSC Links report" },
  priorityPageReferringDomains: {
    baseline: 0,
    target12Week: 8,
    source: "Ahrefs/GSC per URL",
  },
  gsc404AffectedPages: {
    baseline: 8,
    target12Week: 0,
    source: "Coverage drilldown",
  },
  brandedSearchCTR: {
    note: "Track 'ask berkshire homes' + 'Dr. Jan Duffy Las Vegas' in GSC",
  },
};

export function trackBacklinkUrl(
  path: string,
  options: {
    source: string;
    medium: OutreachChannel extends string ? string : string;
    campaign: string;
    content?: string;
  },
): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(normalized, CAMPAIGN_BASE_URL);
  url.searchParams.set("utm_source", options.source);
  url.searchParams.set("utm_medium", options.medium);
  url.searchParams.set("utm_campaign", options.campaign);
  if (options.content) {
    url.searchParams.set("utm_content", options.content);
  }
  return url.toString();
}
