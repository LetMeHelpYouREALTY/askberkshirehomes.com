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
  title: "Find a Home in Del Webb Lake Las Vegas | 55+ | Dr. Jan Duffy",
  description:
    "How do you find a 55+ home in Del Webb Lake Las Vegas? Dr. Jan Duffy answers HOA, amenities, and pricing with Berkshire Hathaway HomeServices guidance. $400,000 - $900,000. Call (702) 842-1192.",
  keywords: [
    "Del Webb Lake Las Vegas homes for sale",
    "Del Webb Lake Las Vegas 55+",
    "Las Vegas active adult communities",
    "Dr. Jan Duffy",
    "Berkshire Hathaway HomeServices",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "55+ Communities", url: "/55-plus-communities" },
  {
    name: "Del Webb Lake Las Vegas",
    url: "/55-plus-communities/del-webb-lake-las-vegas",
  },
];

const faqs = [
  {
    question: "What is the typical price range in Del Webb Lake Las Vegas?",
    answer:
      "Homes commonly trade around $400,000 - $900,000, depending on square footage, updates, and view or golf premiums. Dr. Jan Duffy confirms street-level comps before you offer.",
  },
  {
    question: "What amenities does Del Webb Lake Las Vegas include?",
    answer:
      "Del Webb at Lake Las Vegas pairs active-adult floor plans with resort pools, fitness, and lake-area amenities in Henderson. Exact access rules and fees are in the HOA documents — she reviews those with you during the search.",
  },
  {
    question: "Why hire Dr. Jan Duffy for a Del Webb Lake Las Vegas search?",
    answer:
      "Age verification, HOA rental rules, and amenity tradeoffs are specific. As a Berkshire Hathaway HomeServices agent, she keeps strategy, tours, and offers personal — including CA/AZ relocation timing.",
  },
  {
    question: "How do I start touring Del Webb Lake Las Vegas?",
    answer:
      "Book a buyer consultation, filter the 55+ price band in the MLS widget, then schedule a home showing for addresses that match your must-haves.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateSeniorCommunitySchema({
    name: "Del Webb Lake Las Vegas",
    description:
      "Del Webb at Lake Las Vegas pairs active-adult floor plans with resort pools, fitness, and lake-area amenities in Henderson.",
    priceRange: "$400,000 - $900,000",
    numberOfHomes: 1200,
    amenities: [
      { name: "Lake access", description: "Lake Las Vegas setting" },
      { name: "Resort pools", description: "Resort-style pools" },
      { name: "Fitness", description: "Fitness facilities" },
      { name: "Pickleball", description: "Pickleball courts" },
    ],
    latitude: 36.121,
    longitude: -114.925,
    addressLocality: "Henderson",
    hoaFees: "Varies by product",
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
          h1="Want Del Webb living at Lake Las Vegas — what should you ask first?"
          subhead="Resort-style 55+ near the lake — Dr. Jan Duffy covers HOA, views, and tour logistics for Henderson buyers."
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
          title="Del Webb Lake Las Vegas — homes in a 55+ friendly price band"
          subtitle="Filter live MLS inventory through Dr. Jan Duffy’s Berkshire Hathaway HomeServices office, then book a showing."
          priceMin="250000"
          priceMax="1500000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What buyers ask about Del Webb Lake Las Vegas
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Del Webb at Lake Las Vegas pairs active-adult floor plans with
                resort pools, fitness, and lake-area amenities in Henderson.
                Typical pricing sits around $400,000–$900,000; HOA dues vary by
                product and amenity package. Dr. Jan Duffy confirms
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
          heading="Buyer questions about Del Webb Lake Las Vegas"
          intro="Straight answers for people searching active-adult homes — and deciding whether Dr. Jan Duffy is the right guide."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Consultation, showing, or in-person appointment for your Del Webb Lake Las Vegas search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
