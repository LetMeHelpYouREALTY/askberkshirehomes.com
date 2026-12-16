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
  title: "Find a Home in Green Valley | Dr. Jan Duffy",
  description:
    "How do you find a home in Green Valley? Dr. Jan Duffy answers price, HOA, and tour questions with Berkshire Hathaway HomeServices representation. Median near $520,000. Call (702) 842-1192.",
  keywords: [
    "Green Valley homes for sale",
    "Green Valley real estate",
    "Dr. Jan Duffy Green Valley",
    "Berkshire Hathaway HomeServices Las Vegas",
    "luxury home search Las Vegas",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "Green Valley", url: "/neighborhoods/green-valley" },
];

const faqs = [
  {
    question: "What is the median price in Green Valley?",
    answer:
      "Green Valley’s median is about $520,000. Updated single-family homes and golf-course lots price higher; attached product can open lower entry points.",
  },
  {
    question: "What amenities matter most to Green Valley buyers?",
    answer:
      "Common priorities include The District at Green Valley Ranch, golf courses, walking trails, and square footage for multi-generational stays. Dr. Jan Duffy ranks listings against your must-haves.",
  },
  {
    question: "Why hire Dr. Jan Duffy for Green Valley?",
    answer:
      "She answers HOA and inspection questions early, filters MLS inventory through RealScout, and keeps offer strategy personal under Berkshire Hathaway HomeServices.",
  },
  {
    question: "How fast do Green Valley homes sell?",
    answer:
      "Competitive, well-priced homes often see activity within the first two to three weeks. Pricing strategy depends on condition and recent street-level comps.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "Green Valley",
    slug: "green-valley",
    description:
      "Green Valley in Henderson — mature landscaping, The District retail, golf courses, and a median near $520,000.",
    medianPrice: "$520,000",
    latitude: 36.0219,
    longitude: -115.0497,
    containedIn: "Henderson",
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
          h1="Searching for a Green Valley home — what should you ask first?"
          subhead="Dr. Jan Duffy helps buyers weigh Green Valley Ranch, The District access, and HOA packages before touring Henderson inventory."
          imageKey="classicHome"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All neighborhoods", href: "/neighborhoods" }}
        />

        <RealScoutOfficeWidget
          title="Green Valley homes for sale — live MLS"
          subtitle="Filter Green Valley inventory with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then book a showing."
          priceMin="400000"
          priceMax="2000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Green Valley fit questions
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Buyers usually ask about lot size, remodel vintage, golf
                proximity, and drive time to Harry Reid International Airport.
                Those answers come before the showing calendar — that is the Dr.
                Jan Duffy process.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Resale vs newer product
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Green Valley includes 1980s–2000s resale stock next to refreshed
                homes. Berkshire Hathaway HomeServices comps keep you from
                overpaying for cosmetic updates that do not move appraisal.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Local agent, BHHS reach
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Hire Dr. Jan when you want one agent for strategy and tours,
                plus network support if your California or Arizona sale must
                sync with a Henderson purchase.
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
          heading="Buyer questions about finding a home in Green Valley"
          intro="Direct answers for people searching Green Valley — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, or in-person appointment — use the path that matches your Green Valley search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
