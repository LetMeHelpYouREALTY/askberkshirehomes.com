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
  title: "Find a Home in Mountains Edge | Dr. Jan Duffy",
  description:
    "How do you find a home in Mountains Edge? Dr. Jan Duffy answers price, HOA, and tour questions with Berkshire Hathaway HomeServices representation. Median near $475,000. Call (702) 842-1192.",
  keywords: [
    "Mountains Edge homes for sale",
    "Mountains Edge real estate",
    "Dr. Jan Duffy Mountains Edge",
    "Berkshire Hathaway HomeServices Las Vegas",
    "luxury home search Las Vegas",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "Mountains Edge", url: "/neighborhoods/mountains-edge" },
];

const faqs = [
  {
    question: "What is the median price in Mountains Edge?",
    answer: "About $475,000. View lots and upgraded homes trade higher.",
  },
  {
    question: "What amenities are common?",
    answer:
      "Parks, trails, and community centers are typical talking points. Specific HOA packages vary by village — Dr. Jan reviews them with you.",
  },
  {
    question: "Is Mountains Edge suitable for relocators?",
    answer:
      "Yes for buyers who want southwest valley access and mountain views. Compare it with Southern Highlands in consultation if golf is also on your list.",
  },
  {
    question: "How do I start the search?",
    answer:
      "Book a buyer consultation, filter MLS listings above, then schedule showings.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "Mountains Edge",
    slug: "mountains-edge",
    description:
      "Mountains Edge in southwest Las Vegas — mountain views, parks, master-planned amenities, median near $475,000.",
    medianPrice: "$475,000",
    latitude: 36.006,
    longitude: -115.266,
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
          h1="How do you find a Mountains Edge home with the right views and price?"
          subhead="Southwest Las Vegas mountain-view lots and HOA facts — Dr. Jan Duffy helps you shortlist before touring."
          imageKey="services"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All neighborhoods", href: "/neighborhoods" }}
        />

        <RealScoutOfficeWidget
          title="Mountains Edge homes for sale — live MLS"
          subtitle="Filter Mountains Edge inventory with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then book a showing."
          priceMin="350000"
          priceMax="1500000"
        />

        <LuxuryContentSection
          h2="Views vs interior lots"
          imageKey="desertEstate"
        >
          <p>
            View premiums are real. Dr. Jan Duffy shows street-level comps so
            you know what the mountain vista actually costs.
          </p>
        </LuxuryContentSection>
        <LuxuryContentSection
          h2="Southwest Las Vegas logistics"
          imageKey="agentPortrait"
          reverse
          className="bg-stone-50"
        >
          <p>
            Drive times to the Strip, I-15, and employment centers shape the
            search. She builds the tour route around your work week.
          </p>
        </LuxuryContentSection>
        <LuxuryContentSection
          h2="BHHS buyer representation"
          imageKey="modernInterior"
        >
          <p>
            One agent, clear answers, RealScout inventory — including support if
            you are selling in California or Arizona.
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
          heading="Buyer questions about finding a home in Mountains Edge"
          intro="Direct answers for people searching Mountains Edge — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, or in-person appointment — use the path that matches your Mountains Edge search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
