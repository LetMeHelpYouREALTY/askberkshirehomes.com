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
  title: "Find a Home in Skye Canyon | Dr. Jan Duffy",
  description:
    "How do you find a home in Skye Canyon? Dr. Jan Duffy answers price, HOA, and tour questions with Berkshire Hathaway HomeServices representation. Median near $550,000. Call (702) 842-1192.",
  keywords: [
    "Skye Canyon homes for sale",
    "Skye Canyon real estate",
    "Dr. Jan Duffy Skye Canyon",
    "Berkshire Hathaway HomeServices Las Vegas",
    "luxury home search Las Vegas",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "Skye Canyon", url: "/neighborhoods/skye-canyon" },
];

const faqs = [
  {
    question: "What is the median price in Skye Canyon?",
    answer:
      "About $550,000. Larger lots and upgraded elevations price higher; some townhome product opens lower.",
  },
  {
    question: "What amenities does Skye Canyon offer?",
    answer:
      "Buyers often cite Skye Canyon Park, trails, community pools, and mountain views. Exact amenities depend on village and HOA — Dr. Jan reviews docs with you.",
  },
  {
    question: "Why hire Dr. Jan Duffy here?",
    answer:
      "Newer master plans change quickly. She keeps you current on inventory and incentives while staying your single point of contact.",
  },
  {
    question: "How do I tour Skye Canyon?",
    answer:
      "Filter MLS listings above, then book a home showing or pair a consultation with a same-week tour route.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "Skye Canyon",
    slug: "skye-canyon",
    description:
      "Skye Canyon — newer northwest Las Vegas master plan with mountain views, Skye Canyon Park, and a median near $550,000.",
    medianPrice: "$550,000",
    latitude: 36.282,
    longitude: -115.325,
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
          h1="Is Skye Canyon the right place to find your next home?"
          subhead="Newer floor plans, mountain views, and HOA amenities decoded by Dr. Jan Duffy for northwest Las Vegas buyers."
          imageKey="modernInterior"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All neighborhoods", href: "/neighborhoods" }}
        />

        <RealScoutOfficeWidget
          title="Skye Canyon homes for sale — live MLS"
          subtitle="Filter Skye Canyon inventory with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then book a showing."
          priceMin="400000"
          priceMax="2000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What Skye Canyon buyers ask
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Lot premiums, builder vs resale, and commute to the 215 beltway
                dominate early calls. Dr. Jan answers those before touring every
                model home on the map.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Modern inventory, disciplined offers
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Newer communities still need appraisal and inspection strategy.
                Berkshire Hathaway HomeServices representation keeps the process
                sharp.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Relocating from CA or AZ
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                If you are trading coastal prices for Nevada square footage, she
                models payment and HOA impact in the first consultation.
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
          heading="Buyer questions about finding a home in Skye Canyon"
          intro="Direct answers for people searching Skye Canyon — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, or in-person appointment — use the path that matches your Skye Canyon search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
