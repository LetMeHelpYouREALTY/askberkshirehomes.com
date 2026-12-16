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
  title: "Find a Home in Summerlin | Dr. Jan Duffy",
  description:
    "How do you find a home in Summerlin? Dr. Jan Duffy answers price, HOA, and tour questions with Berkshire Hathaway HomeServices representation. Median near $625,000. Call (702) 842-1192.",
  keywords: [
    "Summerlin homes for sale",
    "Summerlin real estate",
    "Dr. Jan Duffy Summerlin",
    "Berkshire Hathaway HomeServices Las Vegas",
    "luxury home search Las Vegas",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "Summerlin", url: "/neighborhoods/summerlin" },
];

const faqs = [
  {
    question: "What is the median home price in Summerlin?",
    answer:
      "As of early 2026, Summerlin’s median home price is about $625,000. Guard-gated villages and The Ridges push well above $1M; entry points in some villages start in the mid-$400Ks depending on size and updates.",
  },
  {
    question: "How do I choose a Summerlin village?",
    answer:
      "Start with commute to the Strip or Summerlin Hospital, HOA fee range, and whether you want golf, trail access, or Downtown Summerlin walkability. Dr. Jan Duffy shortlists villages before touring so you compare apples to apples.",
  },
  {
    question: "Why use Berkshire Hathaway HomeServices in Summerlin?",
    answer:
      "BHHS brings MLS reach plus a national referral network. Dr. Jan Duffy pairs that with personal buyer strategy — consultation, RealScout shortlist, then showings — so CA and AZ relocators get Nevada-specific guidance without losing continuity.",
  },
  {
    question: "How do I start a Summerlin home search with Dr. Jan Duffy?",
    answer:
      "Book a buyer consultation, set price and must-haves, filter the office listings on this page, then schedule a home showing or an in-person appointment at her Las Vegas office.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "Summerlin",
    slug: "summerlin",
    description:
      "Master-planned Summerlin with Red Rock Canyon views, 150+ parks, Downtown Summerlin retail, and homes typically from the mid-$400Ks into multimillion-dollar Ridges estates.",
    medianPrice: "$625,000",
    latitude: 36.1672,
    longitude: -115.331,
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
          h1="Looking for a home in Summerlin — where do you start?"
          subhead="Dr. Jan Duffy answers Summerlin village fit, HOA rules, and price bands before you tour — Berkshire Hathaway HomeServices representation for Las Vegas buyers and CA/AZ relocators."
          imageKey="luxuryExterior"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All neighborhoods", href: "/neighborhoods" }}
        />

        <RealScoutOfficeWidget
          title="Summerlin homes for sale — live MLS"
          subtitle="Filter Summerlin inventory with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then book a showing."
          priceMin="500000"
          priceMax="5000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What buyers ask about Summerlin villages
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Summerlin spans distinct villages near Red Rock Canyon and
                Downtown Summerlin. Dr. Jan Duffy maps your commute, square
                footage needs, and HOA dues to the right village before the
                calendar fills with mismatched tours.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why hire Dr. Jan for a Summerlin search
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                You get one Berkshire Hathaway HomeServices agent — not a call
                center — who reads comps by street, flags private-sale
                opportunities, and coordinates California or Arizona move
                timelines when your search crosses state lines.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                How Summerlin inventory actually moves
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Well-priced homes often move in about three weeks. Live MLS
                filters above start at $500K so you see competitive Summerlin
                inventory, then book a showing when a listing matches your
                shortlist.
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
          heading="Buyer questions about finding a home in Summerlin"
          intro="Direct answers for people searching Summerlin — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, or in-person appointment — use the path that matches your Summerlin search."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
