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

        <LuxuryContentSection
          h2="What Skye Canyon buyers ask"
          imageKey="desertEstate"
        >
          <p>
            Lot premiums, builder vs resale, and commute to the 215 beltway
            dominate early calls. Dr. Jan answers those before touring every
            model home on the map.
          </p>
        </LuxuryContentSection>
        <LuxuryContentSection
          h2="Modern inventory, disciplined offers"
          imageKey="agentPortrait"
          reverse
          className="bg-stone-50"
        >
          <p>
            Newer communities still need appraisal and inspection strategy.
            Berkshire Hathaway HomeServices representation keeps the process
            sharp.
          </p>
        </LuxuryContentSection>
        <LuxuryContentSection
          h2="Relocating from CA or AZ"
          imageKey="modernInterior"
        >
          <p>
            If you are trading coastal prices for Nevada square footage, she
            models payment and HOA impact in the first consultation.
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
