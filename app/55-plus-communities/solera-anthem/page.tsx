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
  title: "Find a Home in Solera at Anthem | 55+ | Dr. Jan Duffy",
  description:
    "How do you find a 55+ home in Solera at Anthem? Dr. Jan Duffy answers HOA, amenities, and pricing with Berkshire Hathaway HomeServices guidance. $380,000 - $650,000. Call (702) 842-1192.",
  keywords: [
    "Solera at Anthem homes for sale",
    "Solera at Anthem 55+",
    "Las Vegas active adult communities",
    "Dr. Jan Duffy",
    "Berkshire Hathaway HomeServices",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "55+ Communities", url: "/55-plus-communities" },
  { name: "Solera at Anthem", url: "/55-plus-communities/solera-anthem" },
];

const faqs = [
  {
    question: "What is the typical price range in Solera at Anthem?",
    answer:
      "Homes commonly trade around $380,000 - $650,000, depending on square footage, updates, and view or golf premiums. Dr. Jan Duffy confirms street-level comps before you offer.",
  },
  {
    question: "What amenities does Solera at Anthem include?",
    answer:
      "Solera at Anthem is a guard-gated active-adult community in Henderson with clubhouse, fitness, and tennis amenities. Exact access rules and fees are in the HOA documents — she reviews those with you during the search.",
  },
  {
    question: "Why hire Dr. Jan Duffy for a Solera at Anthem search?",
    answer:
      "Age verification, HOA rental rules, and amenity tradeoffs are specific. As a Berkshire Hathaway HomeServices agent, she keeps strategy, tours, and offers personal — including CA/AZ relocation timing.",
  },
  {
    question: "How do I start touring Solera at Anthem?",
    answer:
      "Book a buyer consultation, filter the 55+ price band in the MLS widget, then schedule a home showing for addresses that match your must-haves.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateSeniorCommunitySchema({
    name: "Solera at Anthem",
    description:
      "Solera at Anthem is a guard-gated active-adult community in Henderson with clubhouse, fitness, and tennis amenities.",
    priceRange: "$380,000 - $650,000",
    numberOfHomes: 1100,
    amenities: [
      { name: "Guard-gated entry", description: "Staffed or gated access" },
      { name: "Clubhouse", description: "Community clubhouse" },
      { name: "Fitness", description: "Fitness facilities" },
      { name: "Tennis", description: "Tennis courts" },
    ],
    latitude: 35.965,
    longitude: -115.09,
    addressLocality: "Henderson",
    hoaFees: "Often lower than mega-communities",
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
          h1="How do you find a home in Solera at Anthem?"
          subhead="Guard-gated Henderson 55+ living — Dr. Jan Duffy explains scale, HOA, and how it compares to larger Sun City options."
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
          title="Solera at Anthem — homes in a 55+ friendly price band"
          subtitle="Filter live MLS inventory through Dr. Jan Duffy’s Berkshire Hathaway HomeServices office, then book a showing."
          priceMin="250000"
          priceMax="1500000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What buyers ask about Solera at Anthem
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Solera at Anthem is a guard-gated active-adult community in
                Henderson with clubhouse, fitness, and tennis amenities. Typical
                pricing sits around $380,000–$650,000; HOA dues are often lower
                than larger mega-communities. Dr. Jan Duffy confirms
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
          heading="Buyer questions about Solera at Anthem"
          intro="Straight answers for people searching active-adult homes — and deciding whether Dr. Jan Duffy is the right guide."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Consultation, showing, or in-person appointment for your Solera at Anthem search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
