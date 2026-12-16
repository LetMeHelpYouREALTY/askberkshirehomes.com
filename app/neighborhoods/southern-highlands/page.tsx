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
  title: "Find a Home in Southern Highlands | Dr. Jan Duffy",
  description:
    "How do you find a home in Southern Highlands? Dr. Jan Duffy answers price, HOA, and tour questions with Berkshire Hathaway HomeServices representation. Median near $750,000. Call (702) 842-1192.",
  keywords: [
    "Southern Highlands homes for sale",
    "Southern Highlands real estate",
    "Dr. Jan Duffy Southern Highlands",
    "Berkshire Hathaway HomeServices Las Vegas",
    "luxury home search Las Vegas",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "Southern Highlands", url: "/neighborhoods/southern-highlands" },
];

const faqs = [
  {
    question: "What is the median price in Southern Highlands?",
    answer:
      "Southern Highlands’ median is about $750,000. Guard-gated and golf-course homes often trade higher; some attached product opens lower.",
  },
  {
    question: "Is Southern Highlands good for relocators?",
    answer:
      "Many CA and AZ buyers like the golf amenities and mountain views. Dr. Jan Duffy compares it to Summerlin and Henderson so you choose on commute and lifestyle facts, not slogans.",
  },
  {
    question: "How do I tour Southern Highlands homes?",
    answer:
      "Filter the widget above, then book a home showing. For multi-home days, an in-person appointment first helps sequence the tour efficiently.",
  },
  {
    question: "Why Berkshire Hathaway HomeServices here?",
    answer:
      "You get MLS access, national referral support, and Dr. Jan Duffy’s local negotiation — especially useful when your sale and purchase span state lines.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "Southern Highlands",
    slug: "southern-highlands",
    description:
      "Southern Highlands — master-planned golf community in southwest Las Vegas with mountain views and a median near $750,000.",
    medianPrice: "$750,000",
    latitude: 35.995,
    longitude: -115.206,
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
          h1="Want a Southern Highlands home — which questions come first?"
          subhead="Golf, gate, and mountain-view premiums explained by Dr. Jan Duffy before you tour southwest Las Vegas luxury inventory."
          imageKey="desertEstate"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All neighborhoods", href: "/neighborhoods" }}
        />

        <RealScoutOfficeWidget
          title="Southern Highlands homes for sale — live MLS"
          subtitle="Filter Southern Highlands inventory with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then book a showing."
          priceMin="500000"
          priceMax="4000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Southern Highlands buyer checklist
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Ask about golf memberships, gate structure, HOA caps, and drive
                time to I-15. Dr. Jan Duffy turns that checklist into a filtered
                MLS shortlist.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Luxury without guessing comps
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                View lots and golf-course frontage price differently than
                interior streets. BHHS comps keep offers grounded.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Personal representation
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Strategy stays with Dr. Jan — ideal when you are relocating from
                California or Arizona and need one accountable agent.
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
          heading="Buyer questions about finding a home in Southern Highlands"
          intro="Direct answers for people searching Southern Highlands — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, or in-person appointment — use the path that matches your Southern Highlands search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
