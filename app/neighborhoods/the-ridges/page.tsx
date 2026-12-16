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
  title: "Find a Home in The Ridges | Dr. Jan Duffy",
  description:
    "How do you find a home in The Ridges? Dr. Jan Duffy answers price, HOA, and tour questions with Berkshire Hathaway HomeServices representation. Median near $2,500,000. Call (702) 842-1192.",
  keywords: [
    "The Ridges homes for sale",
    "The Ridges real estate",
    "Dr. Jan Duffy The Ridges",
    "Berkshire Hathaway HomeServices Las Vegas",
    "luxury home search Las Vegas",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "The Ridges", url: "/neighborhoods/the-ridges" },
];

const faqs = [
  {
    question: "What is the median price in The Ridges?",
    answer:
      "The Ridges median is about $2.5 million. Smaller homes can start near $1.5M; custom estates with premium views can exceed $10M–$15M.",
  },
  {
    question: "Is The Ridges guard-gated?",
    answer:
      "Yes. The community uses staffed entry and defined villages with strict design guidelines. Guest and contractor access rules are part of every buyer briefing.",
  },
  {
    question: "Why hire Dr. Jan Duffy for a Ridges purchase?",
    answer:
      "Luxury deals need discretion and street-level comps. As a Berkshire Hathaway HomeServices agent, she stays on strategy calls, showings, and offer review personally.",
  },
  {
    question: "How do I start a Ridges home search?",
    answer:
      "Book a buyer consultation, confirm budget and view priorities, filter the luxury MLS band above, then schedule private showings.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "The Ridges",
    slug: "the-ridges",
    description:
      "The Ridges in Summerlin — guard-gated custom estates, Bear’s Best golf, Red Rock and Strip views, median near $2.5M.",
    medianPrice: "$2,500,000",
    latitude: 36.1455,
    longitude: -115.352,
    containedIn: "Las Vegas",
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
          h1="How do luxury buyers find a home in The Ridges?"
          subhead="Discretion, comps, and gated-community rules — Dr. Jan Duffy guides Berkshire Hathaway HomeServices clients through Summerlin’s ultra-luxury Ridges villages."
          imageKey="desertEstate"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All neighborhoods", href: "/neighborhoods" }}
        />

        <RealScoutOfficeWidget
          title="The Ridges homes for sale — live MLS"
          subtitle="Filter The Ridges inventory with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then book a showing."
          priceMin="1500000"
          priceMax="15000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What The Ridges search really requires
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Architectural guidelines, guard-gate logistics, and view
                premiums matter as much as bed count. Dr. Jan Duffy frames those
                constraints before you tour multimillion-dollar estates.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why BHHS for ultra-luxury
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Berkshire Hathaway HomeServices clients expect confidentiality
                and accurate comps. Dr. Jan keeps showings tightly managed and
                coordinates off-market inquiries when appropriate.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                CA and AZ executives relocating
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                If you are comparing Nevada estates with California or Arizona
                holdings, she syncs timelines and referral partners so you are
                not juggling three agents.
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
          heading="Buyer questions about finding a home in The Ridges"
          intro="Direct answers for people searching The Ridges — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, or in-person appointment — use the path that matches your The Ridges search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
