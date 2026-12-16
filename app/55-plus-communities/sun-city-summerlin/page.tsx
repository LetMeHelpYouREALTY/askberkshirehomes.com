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
  title: "Find a Home in Sun City Summerlin | 55+ | Dr. Jan Duffy",
  description:
    "How do you find a 55+ home in Sun City Summerlin? Dr. Jan Duffy answers HOA, amenities, and pricing with Berkshire Hathaway HomeServices guidance. $320,000 - $850,000. Call (702) 842-1192.",
  keywords: [
    "Sun City Summerlin homes for sale",
    "Sun City Summerlin 55+",
    "Las Vegas active adult communities",
    "Dr. Jan Duffy",
    "Berkshire Hathaway HomeServices",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "55+ Communities", url: "/55-plus-communities" },
  {
    name: "Sun City Summerlin",
    url: "/55-plus-communities/sun-city-summerlin",
  },
];

const faqs = [
  {
    question: "What is the typical price range in Sun City Summerlin?",
    answer:
      "Homes commonly trade around $320,000 - $850,000, depending on square footage, updates, and view or golf premiums. Dr. Jan Duffy confirms street-level comps before you offer.",
  },
  {
    question: "What amenities does Sun City Summerlin include?",
    answer:
      "Sun City Summerlin offers 7,700+ homes, three golf courses, four recreation centers, and 100+ clubs near Red Rock Canyon and Summerlin retail. Exact access rules and fees are in the HOA documents — she reviews those with you during the search.",
  },
  {
    question: "Why hire Dr. Jan Duffy for a Sun City Summerlin search?",
    answer:
      "Age verification, HOA rental rules, and amenity tradeoffs are specific. As a Berkshire Hathaway HomeServices agent, she keeps strategy, tours, and offers personal — including CA/AZ relocation timing.",
  },
  {
    question: "How do I start touring Sun City Summerlin?",
    answer:
      "Book a buyer consultation, filter the 55+ price band in the MLS widget, then schedule a home showing for addresses that match your must-haves.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateSeniorCommunitySchema({
    name: "Sun City Summerlin",
    description:
      "Sun City Summerlin offers 7,700+ homes, three golf courses, four recreation centers, and 100+ clubs near Red Rock Canyon and Summerlin retail.",
    priceRange: "$320,000 - $850,000",
    numberOfHomes: 7700,
    amenities: [
      {
        name: "Golf courses",
        description: "Three golf courses within the community",
      },
      { name: "Recreation centers", description: "Four recreation centers" },
      { name: "Clubs", description: "100+ resident clubs" },
      { name: "Pools", description: "Multiple community pools" },
    ],
    latitude: 36.2048,
    longitude: -115.2954,
    addressLocality: "Las Vegas",
    hoaFees: "$155–$195/mo",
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
          h1="Looking for a 55+ home in Sun City Summerlin — where do you start?"
          subhead="Nevada’s largest active-adult community decoded by Dr. Jan Duffy — golf, rec centers, HOA fees, and live MLS before you tour."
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
          title="Sun City Summerlin — homes in a 55+ friendly price band"
          subtitle="Filter live MLS inventory through Dr. Jan Duffy’s Berkshire Hathaway HomeServices office, then book a showing."
          priceMin="250000"
          priceMax="1500000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What buyers ask about Sun City Summerlin
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Sun City Summerlin offers 7,700+ homes, three golf courses, four
                recreation centers, and 100+ clubs near Red Rock Canyon and
                Summerlin retail. Typical pricing sits around $320,000–$850,000;
                HOA fees are about $155–$195/mo. Dr. Jan Duffy confirms
                age-occupancy rules and amenity access before you write an
                offer.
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
          heading="Buyer questions about Sun City Summerlin"
          intro="Straight answers for people searching active-adult homes — and deciding whether Dr. Jan Duffy is the right guide."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Consultation, showing, or in-person appointment for your Sun City Summerlin search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
