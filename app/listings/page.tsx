import type { Metadata } from "next";
import Link from "next/link";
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
  combineSchemas,
} from "@/lib/schema";
import { agentInfo } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Las Vegas Homes for Sale | MLS Search with Dr. Jan Duffy",
  description:
    "How do you search Las Vegas MLS homes without getting lost? Dr. Jan Duffy pairs live office listings with buyer strategy. Berkshire Hathaway HomeServices. Call (702) 842-1192.",
  keywords: [
    "Las Vegas homes for sale",
    "MLS listings Las Vegas",
    "Henderson homes",
    "Dr. Jan Duffy listings",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Listings", url: "/listings" },
];

const faqs = [
  {
    question: "Are these listings the full Las Vegas MLS?",
    answer:
      "The RealScout office widget shows for-sale inventory available through Dr. Jan Duffy’s Berkshire Hathaway HomeServices office search. For off-market or coming-soon possibilities, ask in consultation.",
  },
  {
    question: "What price range should I filter first?",
    answer:
      "Start where your payment is comfortable after HOA and taxes. Dr. Jan Duffy helps set a realistic band before you fall in love with out-of-reach homes.",
  },
  {
    question: "Can I search if I am still in California or Arizona?",
    answer:
      "Yes. Many clients shortlist remotely, then fly in for a concentrated showing day she organizes in advance.",
  },
  {
    question: "How do I schedule a tour?",
    answer:
      "Save addresses from the widget, then book a home showing or start with a buyer consultation if your criteria are still forming.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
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
          h1="How do you search Las Vegas homes for sale without wasting weekends?"
          subhead="Live MLS inventory first — then Dr. Jan Duffy turns filters into a showing plan with Berkshire Hathaway HomeServices representation."
          imageKey="luxuryExterior"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{
            label: "Neighborhood guides",
            href: "/neighborhoods",
          }}
        />

        <RealScoutOfficeWidget
          title="Live MLS homes for sale"
          subtitle="Office listings through Dr. Jan Duffy at Berkshire Hathaway HomeServices Nevada Properties. Filter by price, then book a showing."
          priceMin="400000"
          priceMax="8000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Search, then strategy
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                The widget above is the start — not the whole process. Dr. Jan
                Duffy helps you set must-haves, avoid HOA surprises, and
                sequence tours so you compare the right three homes, not thirty
                tabs.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                Why hire Dr. Jan for MLS search
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Anyone can scroll listings. A Berkshire Hathaway HomeServices
                agent who knows your criteria protects you on pricing,
                inspections, and timing — including CA/AZ relocation logistics.
                Call{" "}
                <a
                  href={agentInfo.phoneTel}
                  className="font-medium text-slate-900 underline-offset-2 hover:underline"
                >
                  {agentInfo.phone}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link
                href="/luxury-homes"
                className="font-semibold text-slate-900 underline underline-offset-4"
              >
                Luxury homes
              </Link>
              <Link
                href="/new-construction"
                className="font-semibold text-slate-900 underline underline-offset-4"
              >
                New construction
              </Link>
              <Link
                href="/55-plus-communities"
                className="font-semibold text-slate-900 underline underline-offset-4"
              >
                55+ communities
              </Link>
            </div>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Questions about searching Las Vegas listings"
          intro="Answers for buyers who want MLS access plus a Berkshire Hathaway HomeServices agent who will actually guide the deal."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="From shortlist to keys — consultation, showing, or in-person appointment."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
