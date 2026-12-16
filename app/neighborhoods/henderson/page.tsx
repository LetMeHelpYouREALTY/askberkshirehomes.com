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
  title: "Find a Home in Henderson | Dr. Jan Duffy",
  description:
    "How do you find a home in Henderson? Dr. Jan Duffy answers price, HOA, and tour questions with Berkshire Hathaway HomeServices representation. Median near $485,000. Call (702) 842-1192.",
  keywords: [
    "Henderson homes for sale",
    "Henderson real estate",
    "Dr. Jan Duffy Henderson",
    "Berkshire Hathaway HomeServices Las Vegas",
    "luxury home search Las Vegas",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "Henderson", url: "/neighborhoods/henderson" },
];

const faqs = [
  {
    question: "What is the median home price in Henderson?",
    answer:
      "Henderson’s median is about $485,000 as of early 2026. Condos and townhomes can price lower; custom homes near Lake Las Vegas and Anthem Country Club run substantially higher.",
  },
  {
    question: "Which Henderson areas should relocators compare first?",
    answer:
      "Most out-of-state buyers compare Green Valley, Anthem/Inspirada, and Lake Las Vegas for amenities and drive times. Dr. Jan Duffy schedules area tours after a consultation so you feel the differences in one day.",
  },
  {
    question:
      "Can Dr. Jan Duffy help if I am moving from California or Arizona?",
    answer:
      "Yes. She regularly guides CA and AZ buyers through Nevada closing norms and uses Berkshire Hathaway HomeServices referrals when you still need support in your current state.",
  },
  {
    question: "How do I tour Henderson homes?",
    answer:
      "Use the live MLS widget above, then book a home showing for specific addresses or an in-person appointment to refine the list with Dr. Jan Duffy.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "Henderson",
    slug: "henderson",
    description:
      "Henderson, Nevada’s second-largest city, with master-planned communities, Lake Las Vegas, Green Valley retail, and a typical median near $485,000.",
    medianPrice: "$485,000",
    latitude: 36.0395,
    longitude: -114.9817,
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
          h1="How do you find the right home in Henderson?"
          subhead="Compare Green Valley, Anthem, Inspirada, and Lake Las Vegas with Dr. Jan Duffy — clear answers on price, HOAs, and commute before you book showings."
          imageKey="services"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All neighborhoods", href: "/neighborhoods" }}
        />

        <RealScoutOfficeWidget
          title="Henderson homes for sale — live MLS"
          subtitle="Filter Henderson inventory with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then book a showing."
          priceMin="350000"
          priceMax="2500000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Henderson vs Las Vegas — what buyers need to know
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Henderson often means different city services, HOA structures,
                and commute patterns to the airport or Strip. Dr. Jan Duffy
                translates those differences into a practical shortlist, not a
                marketing brochure.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Master-planned options without the guesswork
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                From Green Valley Ranch to Anthem and Inspirada, floor plans and
                amenity packages vary widely. BHHS representation means you see
                true comps and builder vs resale tradeoffs before you write an
                offer.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why Dr. Jan for Henderson searches
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                She keeps strategy, showings, and offer review with one agent.
                California and Arizona buyers get Nevada tax and HOA document
                walkthroughs as part of the same search.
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
          heading="Buyer questions about finding a home in Henderson"
          intro="Direct answers for people searching Henderson — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, or in-person appointment — use the path that matches your Henderson search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
