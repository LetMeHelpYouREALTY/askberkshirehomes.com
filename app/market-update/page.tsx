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
  title: "Las Vegas Market Update for Home Searchers | Dr. Jan Duffy",
  description:
    "What changed this month in the Las Vegas housing market for buyers? Dr. Jan Duffy’s update focuses on finding a home — not noise. Call (702) 842-1192.",
  keywords: [
    "Las Vegas market update",
    "monthly housing update",
    "Las Vegas buyer update",
    "Dr. Jan Duffy",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Market Update", url: "/market-update" },
];

const faqs = [
  {
    question: "How is a market update different from a full report?",
    answer:
      "Updates flag what changed recently; the report frames longer trends. Dr. Jan Duffy uses both to decide whether you should accelerate tours or wait for a better listing set.",
  },
  {
    question: "Should I pause my search after a soft month?",
    answer:
      "Not automatically. Softness in one price band can coexist with competition in another. She checks your specific villages before recommending a pause.",
  },
  {
    question: "Do updates cover California and Arizona buyers?",
    answer:
      "Yes — relocators get Nevada-specific changes plus timing advice if your home sale is still out of state.",
  },
  {
    question: "How do I act on this update?",
    answer:
      "Filter the MLS widget, book a consultation, and schedule showings for homes that match the current opportunity set.",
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
          h1="What changed this month for buyers finding a Las Vegas home?"
          subhead="A concise update from Dr. Jan Duffy — inventory shifts, pricing texture, and where to focus your next tours."
          imageKey="classicHome"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Deeper insights", href: "/market-insights" }}
        />

        <RealScoutOfficeWidget
          title="Homes matching this month’s opportunities"
          subtitle="Browse live MLS listings with Dr. Jan Duffy’s BHHS office widget, then book time to pressure-test the update."
          priceMin="350000"
          priceMax="5000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Updates you can act on
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Monthly noise is endless. Dr. Jan Duffy highlights what actually
                changes tour strategy: new construction incentives, luxury
                days-on-market, and neighborhoods where CA/AZ demand is
                concentrating.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                Why stay with one BHHS agent
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Market updates only compound when the same agent knows your
                criteria. Dr. Jan Duffy keeps that continuity under Berkshire
                Hathaway HomeServices — call{" "}
                <a
                  href={agentInfo.phoneTel}
                  className="font-medium text-slate-900 underline-offset-2 hover:underline"
                >
                  {agentInfo.phone}
                </a>{" "}
                to align this month’s update with your shortlist.
              </p>
            </div>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Questions about using a market update in your search"
          intro="Straight answers for buyers who want signal — and a Berkshire Hathaway HomeServices agent who will act on it with them."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Connect this month’s update to a live tour plan with Dr. Jan Duffy."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
