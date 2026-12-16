import type { Metadata } from "next";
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
  combineSchemas,
} from "@/lib/schema";
import { agentInfo } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Las Vegas Market Report for Home Buyers | Dr. Jan Duffy",
  description:
    "How do you use a Las Vegas market report to find a home? Dr. Jan Duffy explains price bands, days on market, and next steps with BHHS representation. Call (702) 842-1192.",
  keywords: [
    "Las Vegas market report",
    "Las Vegas home prices",
    "buyer market report",
    "Dr. Jan Duffy",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Market Report", url: "/market-report" },
];

const faqs = [
  {
    question: "How often is the Las Vegas market report updated?",
    answer:
      "Dr. Jan Duffy refreshes buyer-facing guidance as MLS conditions shift. For the latest read on your price band, book a consultation rather than relying on a static PDF alone.",
  },
  {
    question: "Which numbers matter most for buyers?",
    answer:
      "Your payment comfort, days on market in your target villages, and list-to-sale ratios on comparable streets. Valley-wide averages are a starting point — not the offer strategy.",
  },
  {
    question: "Can the report help California or Arizona relocators?",
    answer:
      "Yes. Comparing Nevada payment and HOA costs to your current market is part of the first conversation with Dr. Jan Duffy.",
  },
  {
    question: "What is the next step after reading the report?",
    answer:
      "Filter listings above, schedule a buyer consultation, then book showings for homes that fit the plan.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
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
          h1="How do you use a Las Vegas market report to find a home?"
          subhead="Price bands, days on market, and neighborhood comps — Dr. Jan Duffy turns the report into a shortlist and showing plan."
          imageKey="luxuryExterior"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Market insights", href: "/market-insights" }}
        />

        <RealScoutOfficeWidget
          title="Apply the report to live listings"
          subtitle="MLS inventory via Dr. Jan Duffy’s Berkshire Hathaway HomeServices office — filter by the price band you just researched."
          priceMin="400000"
          priceMax="6000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What this report is for
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                A market report only helps if it changes which homes you tour.
                Dr. Jan Duffy walks median prices, absorption, and luxury vs
                mid-market splits — then builds a RealScout shortlist that
                matches your payment range.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                BHHS data discipline, personal advice
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Berkshire Hathaway HomeServices agents see the same MLS — the
                difference is who interprets it with you. Dr. Jan Duffy stays on
                the call, the tour, and the offer. Relocating from California or
                Arizona? She syncs sale timing with Nevada purchase strategy.
                Call{" "}
                <a
                  href={agentInfo.phoneTel}
                  className="font-medium text-slate-900 underline-offset-2 hover:underline"
                >
                  {agentInfo.phone}
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Buyer questions about the Las Vegas market report"
          intro="Practical answers before you hire Dr. Jan Duffy and Berkshire Hathaway HomeServices for the search."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Turn the report into tours — consultation, showing, or office appointment."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
