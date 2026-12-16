import type { Metadata } from "next";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import LuxuryContentSection from "@/components/sections/LuxuryContentSection";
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

        <LuxuryContentSection
          h2="Inspirada questions that matter"
          imageKey="desertEstate"
        >
          <p>
            Pool access rules, solar leases, and lot premiums show up in almost
            every first call. Dr. Jan Duffy gets those answered up front.
          </p>
        </LuxuryContentSection>
        <LuxuryContentSection
          h2="Newer construction nuance"
          imageKey="agentPortrait"
          reverse
          className="bg-stone-50"
        >
          <p>
            Builder inventory and resales compete. She compares incentives
            versus move-in-ready resale under Berkshire Hathaway HomeServices
            representation.
          </p>
        </LuxuryContentSection>
        <LuxuryContentSection
          h2="From CA/AZ to Henderson"
          imageKey="modernInterior"
        >
          <p>
            Relocators often want square footage and amenity access. She models
            payment and timeline in consultation one.
          </p>
          <p className="text-sm text-slate-500">
            Questions? Call{" "}
            <a href={agentInfo.phoneTel} className="font-medium text-slate-900">
              {agentInfo.phone}
            </a>
            .
          </p>
        </LuxuryContentSection>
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
