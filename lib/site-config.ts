// Site Configuration — askberkshirehomes.com (luxury home-finding with Dr. Jan Duffy)

import { getSiteUrl } from "./site-url";

export const siteConfig = {
  name: "Ask Berkshire Homes",
  tagline: "Luxury home search with Dr. Jan Duffy · BHHS",
  pageTitle:
    "Find a Luxury Home with Dr. Jan Duffy | Berkshire Hathaway HomeServices",
  h1: "Find Your Next Home with Dr. Jan Duffy, Berkshire Hathaway HomeServices",
  get url() {
    return getSiteUrl();
  },
  description:
    "Ask the right questions before you buy in Las Vegas, Nevada, California, or Arizona. Work with Dr. Jan Duffy, REALTOR® at Berkshire Hathaway HomeServices Nevada Properties. Call (702) 842-1192.",
  sisterSite: {
    label: "Ask Dr. Jan Duffy Las Vegas real estate questions",
    href: "https://askdrjanduffy.com",
  },
};

export const agentInfo = {
  name: "Dr. Jan Duffy",
  title: "REALTOR®",
  license: "S.0197614.LLC",
  phone: "(702) 842-1192",
  phoneFormatted: "(702) 842-1192",
  phoneTel: "tel:+17028421192",
  email: "info@askberkshirehomes.com",
  brokerage: "Berkshire Hathaway HomeServices Nevada Properties",
};

export const officeInfo = {
  name: "Berkshire Hathaway HomeServices Nevada Properties",
  address: {
    street: "9406 W Lake Mead Blvd, Suite 100",
    city: "Las Vegas",
    state: "NV",
    zip: "89134",
    full: "9406 W Lake Mead Blvd, Suite 100, Las Vegas, NV 89134",
  },
  coordinates: {
    lat: 36.1893,
    lng: -115.2821,
  },
  phone: agentInfo.phone,
  phoneTel: agentInfo.phoneTel,
  hours: {
    monday: "9:00 AM – 6:00 PM",
    tuesday: "9:00 AM – 6:00 PM",
    wednesday: "9:00 AM – 6:00 PM",
    thursday: "9:00 AM – 6:00 PM",
    friday: "9:00 AM – 6:00 PM",
    saturday: "10:00 AM – 4:00 PM",
    sunday: "By appointment",
  },
  gbpUrl: "https://www.google.com/maps?cid=askberkshirehomes",
};

export const serviceMarkets = [
  {
    name: "Las Vegas, Nevada",
    slug: "las-vegas",
    focus: "Luxury estates, master-planned communities, and relocation buyers",
  },
  {
    name: "Nevada",
    slug: "nevada",
    focus: "Statewide referrals through Berkshire Hathaway HomeServices",
  },
  {
    name: "California",
    slug: "california",
    focus: "CA-to-NV relocation and BHHS network referrals",
  },
  {
    name: "Arizona",
    slug: "arizona",
    focus: "Cross-border home searches and BHHS agent coordination",
  },
] as const;

export const marketStats = {
  lastUpdated: "March 2026",
  lasVegas: {
    medianPrice: 450000,
    medianPriceFormatted: "$450,000",
    yearOverYearChange: "+4.2%",
    daysOnMarket: 28,
    activeListings: 4850,
    closedSales: 2340,
    inventoryMonths: 2.1,
  },
};

export const agentStats = {
  servingSince: 2008,
  yearsInLasVegas: 35,
  transactionsClosed: 500,
  volumeClosed: "$127M+",
};

export const valuePropositions = {
  main: "Luxury home-finding guidance for Las Vegas, Nevada, California, and Arizona — with the reach of Berkshire Hathaway HomeServices and the direct attention of Dr. Jan Duffy.",
};

export const uniquenessPoints = [
  {
    title: "You work with Dr. Jan — not a call center",
    body: "Strategy calls, showings, and offer review stay with one Berkshire Hathaway HomeServices agent who knows your criteria.",
  },
  {
    title: "Questions first, listings second",
    body: "Budget, commute, HOA rules, and timeline get answered before you burn weekends touring the wrong homes.",
  },
  {
    title: "BHHS network across NV, CA, and AZ",
    body: "Local Las Vegas execution plus Berkshire Hathaway HomeServices referrals when your search crosses state lines.",
  },
  {
    title: "Luxury inventory with MLS discipline",
    body: "RealScout office listings, private tour scheduling, and comps that match the street — not just the zip code.",
  },
] as const;

export const coreHomeFindingFaqs = [
  {
    question:
      "Why hire a Berkshire Hathaway HomeServices agent to find a home?",
    answer:
      "A Berkshire Hathaway HomeServices agent combines local MLS access with a national referral network. With Dr. Jan Duffy, you get Las Vegas negotiation experience plus coordination when your search touches California or Arizona.",
  },
  {
    question:
      "What makes Dr. Jan Duffy different from other Las Vegas realtors?",
    answer:
      "Dr. Jan Duffy answers strategy questions before the showing calendar fills up. Licensed since 2008 with 35 years in Las Vegas and $127M+ in Dr. Duffy Group career sales, she keeps buyer representation personal — not handed off after the first call.",
  },
  {
    question:
      "Can Dr. Jan Duffy help if I am relocating from California or Arizona?",
    answer:
      "Yes. She regularly guides California and Arizona buyers through Nevada taxes, HOA documents, and neighborhood fit, and uses Berkshire Hathaway HomeServices referrals when you still need listing support in your current state.",
  },
  {
    question: "How do I start a home search in Las Vegas with Dr. Jan Duffy?",
    answer:
      "Book a 30-minute buyer consultation, share your price range and must-haves, then search live MLS inventory through the RealScout office listings on this site. When a home fits, schedule a showing or an in-person office appointment.",
  },
] as const;

export const neighborhoods: Array<{
  name: string;
  slug: string;
  description: string;
  medianPrice: string;
  highlights: string[];
}> = [];

export const services: Array<{
  name: string;
  slug: string;
  description: string;
  icon: string;
}> = [];

export const expertQuotes = {
  market: "",
};

export const commonFAQs = {
  general: [...coreHomeFindingFaqs],
  buying: [] as Array<{ question: string; answer: string }>,
  selling: [] as Array<{ question: string; answer: string }>,
};
