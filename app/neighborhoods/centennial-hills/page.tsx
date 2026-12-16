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
  title: "Find a Home in Centennial Hills | Dr. Jan Duffy",
  description:
    "How do you find a home in Centennial Hills? Dr. Jan Duffy answers price, HOA, and tour questions with Berkshire Hathaway HomeServices representation. Median near $495,000. Call (702) 842-1192.",
  keywords: [
    "Centennial Hills homes for sale",
    "Centennial Hills real estate",
    "Dr. Jan Duffy Centennial Hills",
    "Berkshire Hathaway HomeServices Las Vegas",
    "luxury home search Las Vegas",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "Centennial Hills", url: "/neighborhoods/centennial-hills" },
];

const faqs = [
  {
    question: "What is the median price in Centennial Hills?",
    answer:
      "About $495,000. Updated homes and larger lots price higher; some attached homes open lower entry points.",
  },
  {
    question: "What should I compare near Centennial Hills?",
    answer:
      "Many buyers also look at Skye Canyon and Providence. Dr. Jan Duffy sets up a side-by-side tour so you feel construction age and HOA differences.",
  },
  {
    question: "Why Berkshire Hathaway HomeServices?",
    answer:
      "Local MLS execution plus a national network when your move involves California or Arizona. Dr. Jan Duffy is the local quarterback.",
  },
  {
    question: "How do I begin?",
    answer:
      "Schedule a buyer consultation, filter the widget, then book showings for your top addresses.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "Centennial Hills",
    slug: "centennial-hills",
    description:
      "Centennial Hills in northwest Las Vegas — parks, medical corridor access, mountain proximity, median near $495,000.",
    medianPrice: "$495,000",
    latitude: 36.2785,
    longitude: -115.294,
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
          h1="How do you find a Centennial Hills home that fits your commute?"
          subhead="Northwest Las Vegas parks, medical corridor access, and price bands — Dr. Jan Duffy shortlists before you tour."
          imageKey="classicHome"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All neighborhoods", href: "/neighborhoods" }}
        />

        <RealScoutOfficeWidget
          title="Centennial Hills homes for sale — live MLS"
          subtitle="Filter Centennial Hills inventory with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then book a showing."
          priceMin="350000"
          priceMax="1500000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Commute and daily logistics
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Centennial Hills buyers care about the 215, Centennial Hills
                Hospital area, and trail access. Those facts drive the shortlist
                more than brochure language.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Solid mid-market inventory
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Median near $495K with a mix of 2000s resale and newer builds.
                BHHS comps protect you on bidding strategy.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                One agent through closing
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Dr. Jan Duffy stays on your search from consultation through
                offer — including CA/AZ relocation coordination.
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
          heading="Buyer questions about finding a home in Centennial Hills"
          intro="Direct answers for people searching Centennial Hills — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, or in-person appointment — use the path that matches your Centennial Hills search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
