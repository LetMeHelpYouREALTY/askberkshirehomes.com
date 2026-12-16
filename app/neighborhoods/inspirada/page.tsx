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
  title: "Find a Home in Inspirada | Dr. Jan Duffy",
  description:
    "How do you find a home in Inspirada? Dr. Jan Duffy answers price, HOA, and tour questions with Berkshire Hathaway HomeServices representation. Median near $525,000. Call (702) 842-1192.",
  keywords: [
    "Inspirada homes for sale",
    "Inspirada real estate",
    "Dr. Jan Duffy Inspirada",
    "Berkshire Hathaway HomeServices Las Vegas",
    "luxury home search Las Vegas",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "Inspirada", url: "/neighborhoods/inspirada" },
];

const faqs = [
  {
    question: "What is the median price in Inspirada?",
    answer: "About $525,000. Larger floor plans and premium lots price higher.",
  },
  {
    question: "What amenities do Inspirada buyers care about?",
    answer:
      "Resort-style pools, fitness facilities, parks, and walking trails top the list. HOA docs spell out access and fees — review them before you offer.",
  },
  {
    question: "Why hire Dr. Jan Duffy?",
    answer:
      "She keeps buyer strategy personal, filters live MLS inventory, and coordinates multi-state moves through BHHS when needed.",
  },
  {
    question: "How do I tour Inspirada?",
    answer:
      "Use the listings widget, then book a home showing. Pair with a consultation if you are comparing Anthem or Green Valley the same week.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "Inspirada",
    slug: "inspirada",
    description:
      "Inspirada in Henderson — resort-style pools, walking trails, newer construction, median near $525,000.",
    medianPrice: "$525,000",
    latitude: 35.963,
    longitude: -115.116,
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
          h1="Looking for an Inspirada home — what do buyers ask first?"
          subhead="Resort-style Henderson living with clear HOA and floor-plan answers from Dr. Jan Duffy before you tour."
          imageKey="modernInterior"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All neighborhoods", href: "/neighborhoods" }}
        />

        <RealScoutOfficeWidget
          title="Inspirada homes for sale — live MLS"
          subtitle="Filter Inspirada inventory with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then book a showing."
          priceMin="400000"
          priceMax="2000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Inspirada questions that matter
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Pool access rules, solar leases, and lot premiums show up in
                almost every first call. Dr. Jan Duffy gets those answered up
                front.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Newer construction nuance
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Builder inventory and resales compete. She compares incentives
                versus move-in-ready resale under Berkshire Hathaway
                HomeServices representation.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                From CA/AZ to Henderson
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Relocators often want square footage and amenity access. She
                models payment and timeline in consultation one.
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
          heading="Buyer questions about finding a home in Inspirada"
          intro="Direct answers for people searching Inspirada — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, or in-person appointment — use the path that matches your Inspirada search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
