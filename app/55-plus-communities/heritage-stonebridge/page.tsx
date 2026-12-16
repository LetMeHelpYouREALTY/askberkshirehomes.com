import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import RealScoutOfficeWidget from "@/components/realscout/RealScoutOfficeWidget";
import HomeFindingQuestions from "@/components/sections/HomeFindingQuestions";
import CalendlyTrio from "@/components/calendly/CalendlyTrio";
import NapStrip from "@/components/sections/NapStrip";
import SchemaScript from "@/components/SchemaScript";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateSeniorCommunitySchema,
  combineSchemas,
} from "@/lib/schema";
import { agentInfo } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Find a Home in Heritage at Stonebridge | 55+ | Dr. Jan Duffy",
  description:
    "How do you find a 55+ home in Heritage at Stonebridge? Dr. Jan Duffy answers HOA, amenities, and pricing with Berkshire Hathaway HomeServices guidance. $400,000 - $750,000. Call (702) 842-1192.",
  keywords: [
    "Heritage at Stonebridge homes for sale",
    "Heritage at Stonebridge 55+",
    "Las Vegas active adult communities",
    "Dr. Jan Duffy",
    "Berkshire Hathaway HomeServices",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "55+ Communities", url: "/55-plus-communities" },
  {
    name: "Heritage at Stonebridge",
    url: "/55-plus-communities/heritage-stonebridge",
  },
];

const faqs = [
  {
    question: "What is the typical price range in Heritage at Stonebridge?",
    answer:
      "Homes commonly trade around $400,000 - $750,000, depending on square footage, updates, and view or golf premiums. Dr. Jan Duffy confirms street-level comps before you offer.",
  },
  {
    question: "What amenities does Heritage at Stonebridge include?",
    answer:
      "Heritage at Stonebridge offers clubhouse, pool, fitness, and social programming in a smaller-scale Summerlin 55+ setting. Exact access rules and fees are in the HOA documents — she reviews those with you during the search.",
  },
  {
    question: "Why hire Dr. Jan Duffy for a Heritage at Stonebridge search?",
    answer:
      "Age verification, HOA rental rules, and amenity tradeoffs are specific. As a Berkshire Hathaway HomeServices agent, she keeps strategy, tours, and offers personal — including CA/AZ relocation timing.",
  },
  {
    question: "How do I start touring Heritage at Stonebridge?",
    answer:
      "Book a buyer consultation, filter the 55+ price band in the MLS widget, then schedule a home showing for addresses that match your must-haves.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateSeniorCommunitySchema({
    name: "Heritage at Stonebridge",
    description:
      "Heritage at Stonebridge offers clubhouse, pool, fitness, and social programming in a smaller-scale Summerlin 55+ setting.",
    priceRange: "$400,000 - $750,000",
    numberOfHomes: 900,
    amenities: [
      { name: "Clubhouse", description: "Community clubhouse" },
      { name: "Pool and spa", description: "Pool and spa facilities" },
      { name: "Fitness", description: "Fitness center" },
      { name: "Social clubs", description: "Resident social clubs" },
    ],
    latitude: 36.18,
    longitude: -115.36,
    addressLocality: "Las Vegas",
    hoaFees: "Community-specific",
    ageRestriction: "55+",
  }),
  generateFAQSchema(faqs),
);

export default function Page() {
  return (
    <>
      <SchemaScript schema={pageSchemas} />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Ask Berkshire Homes · Dr. Jan Duffy"
          h1="Is Heritage at Stonebridge the 55+ fit you are looking for?"
          subhead="A more intimate Summerlin active-adult option — Dr. Jan Duffy compares size, HOA, and inventory before you tour."
          imageKey="services"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{
            label: "All 55+ communities",
            href: "/55-plus-communities",
          }}
        />

        <RealScoutOfficeWidget
          title="Heritage at Stonebridge — homes in a 55+ friendly price band"
          subtitle="Filter live MLS inventory through Dr. Jan Duffy’s Berkshire Hathaway HomeServices office, then book a showing."
          priceMin="250000"
          priceMax="1500000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What buyers ask about Heritage at Stonebridge
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Heritage at Stonebridge offers clubhouse, pool, fitness, and
                social programming in a smaller-scale Summerlin 55+ setting.
                Typical pricing sits around $400,000–$750,000; HOA dues are
                community-specific—review docs before you offer. Dr. Jan Duffy
                confirms age-occupancy rules and amenity access before you write
                an offer.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                Why hire Dr. Jan Duffy for 55+ searches
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Active-adult purchases mix lifestyle amenities with legal
                occupancy rules. Berkshire Hathaway HomeServices representation
                keeps documents and negotiations professional; Dr. Jan keeps the
                guidance personal — including California and Arizona relocators
                comparing Nevada dues and taxes. Call{" "}
                <a
                  href={agentInfo.phoneTel}
                  className="font-medium text-slate-900 underline-offset-2 hover:underline"
                >
                  {agentInfo.phone}
                </a>
                .
              </p>
            </div>
            <Link
              href="/55-plus-communities"
              className="inline-flex text-sm font-semibold text-slate-900 underline underline-offset-4"
            >
              Compare all 55+ communities
            </Link>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Buyer questions about Heritage at Stonebridge"
          intro="Straight answers for people searching active-adult homes — and deciding whether Dr. Jan Duffy is the right guide."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Consultation, showing, or in-person appointment for your Heritage at Stonebridge search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
