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
  generateNeighborhoodSchema,
  combineSchemas,
} from "@/lib/schema";
import { agentInfo } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Find a Home in North Las Vegas | Dr. Jan Duffy",
  description:
    "How do you find a home in North Las Vegas? Dr. Jan Duffy answers price, HOA, and tour questions with Berkshire Hathaway HomeServices representation. Median near $385,000. Call (702) 842-1192.",
  keywords: [
    "North Las Vegas homes for sale",
    "North Las Vegas real estate",
    "Dr. Jan Duffy North Las Vegas",
    "Berkshire Hathaway HomeServices Las Vegas",
    "luxury home search Las Vegas",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "North Las Vegas", url: "/neighborhoods/north-las-vegas" },
];

const faqs = [
  {
    question: "What is the median home price in North Las Vegas?",
    answer:
      "About $385,000 as of early 2026. New construction premiums and larger lots push higher; some attached product prices below the median.",
  },
  {
    question: "Should I buy new construction in North Las Vegas?",
    answer:
      "It depends on incentives, lot premiums, and closing timelines. Dr. Jan Duffy reviews builder contracts so you understand upgrades and deadlines before you sign.",
  },
  {
    question: "Can Dr. Jan help investors?",
    answer:
      "Yes — she evaluates rent potential and HOA rules alongside purchase price, then coordinates showings through the MLS widget workflow.",
  },
  {
    question: "How do I start?",
    answer:
      "Book a buyer consultation, set your max price, filter listings above, and schedule showings when three to five homes fit.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "North Las Vegas",
    slug: "north-las-vegas",
    description:
      "North Las Vegas — growing inventory of new construction and resale homes with a median near $385,000.",
    medianPrice: "$385,000",
    latitude: 36.1989,
    longitude: -115.1175,
    containedIn: "North Las Vegas",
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
          h1="How do you find a home in North Las Vegas without overpaying?"
          subhead="New builds vs resale, HOA fees, and investor math — Dr. Jan Duffy gives straight answers for North Las Vegas buyers."
          imageKey="services"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All neighborhoods", href: "/neighborhoods" }}
        />

        <RealScoutOfficeWidget
          title="North Las Vegas homes for sale — live MLS"
          subtitle="Filter North Las Vegas inventory with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then book a showing."
          priceMin="300000"
          priceMax="1200000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                New construction vs resale
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Builder incentives change monthly. Dr. Jan Duffy compares
                turnkey resale against incentives so you do not leave money on
                the table — buyer representation is typically free of charge
                from the builder side.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Entry price with a plan
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Median near $385K attracts first-time and move-up buyers. She
                still runs comps and inspection strategy with Berkshire Hathaway
                HomeServices discipline.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Investors welcome clarity
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Rent comps and HOA rental caps get answered before you chase the
                wrong subdivision.
              </p>
            </div>
            <p className="text-sm text-slate-500">
              Questions? Call{" "}
              <a
                href={agentInfo.phoneTel}
                className="font-medium text-slate-900 underline-offset-2 hover:underline"
              >
                {agentInfo.phone}
              </a>
              .
            </p>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Buyer questions about finding a home in North Las Vegas"
          intro="Direct answers for people searching North Las Vegas — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, or in-person appointment — use the path that matches your North Las Vegas search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
