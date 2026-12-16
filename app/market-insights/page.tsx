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
  title: "Las Vegas Market Insights for Home Buyers | Dr. Jan Duffy",
  description:
    "What do Las Vegas market trends mean for your home search? Dr. Jan Duffy translates 2026 insights into buyer strategy with Berkshire Hathaway HomeServices. Call (702) 842-1192.",
  keywords: [
    "Las Vegas market insights",
    "Las Vegas real estate trends 2026",
    "home buyer market analysis",
    "Dr. Jan Duffy",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Market Insights", url: "/market-insights" },
];

const faqs = [
  {
    question: "Is 2026 a good time to buy in Las Vegas?",
    answer:
      "It depends on your payment comfort, timeline, and neighborhood. Inventory and incentives vary by price band. Dr. Jan Duffy runs the numbers for your criteria instead of quoting a single market slogan.",
  },
  {
    question: "How does California migration affect home search?",
    answer:
      "Many CA buyers compete in Summerlin, Henderson, and luxury pockets. Knowing that demand pattern helps you decide between primary homes and secondary shortlists — Dr. Jan maps it in consultation.",
  },
  {
    question: "Why use Berkshire Hathaway HomeServices for market advice?",
    answer:
      "You get local MLS execution plus referral support when your sale is still in California or Arizona. Dr. Jan Duffy keeps the Nevada search personal.",
  },
  {
    question: "What should I do after reading market insights?",
    answer:
      "Filter the office listings above, book a buyer consultation, then schedule showings for homes that match the strategy — not every open house in the valley.",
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
          h1="What do today’s Las Vegas market trends mean for finding a home?"
          subhead="Dr. Jan Duffy turns migration, inventory, and rate noise into a clear buyer plan — Berkshire Hathaway HomeServices guidance for Nevada, California, and Arizona searches."
          imageKey="modernInterior"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Full market report", href: "/market-report" }}
        />

        <RealScoutOfficeWidget
          title="Shop the market while you learn it"
          subtitle="Live MLS homes through Dr. Jan Duffy’s BHHS office. Filter, shortlist, then book a consultation to apply the insights."
          priceMin="400000"
          priceMax="8000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Insights that change how you tour
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                California migration, employment growth, and limited luxury
                supply still shape Las Vegas pricing. Dr. Jan Duffy filters
                those headlines into neighborhood shortlists and offer timing —
                so you are not reacting to every rumor on social media.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                Why hire Dr. Jan Duffy to interpret the market
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Berkshire Hathaway HomeServices gives you MLS reach and a
                national network. Dr. Jan adds personal strategy: which ZIP
                codes are absorbing CA/AZ demand, where new construction
                incentives beat resale, and when to write a clean offer. Call{" "}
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
                href="/market-report"
                className="font-semibold text-slate-900 underline underline-offset-4"
              >
                Market report
              </Link>
              <Link
                href="/market-update"
                className="font-semibold text-slate-900 underline underline-offset-4"
              >
                Monthly update
              </Link>
              <Link
                href="/neighborhoods"
                className="font-semibold text-slate-900 underline underline-offset-4"
              >
                Neighborhood guides
              </Link>
            </div>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Market questions buyers ask before hiring an agent"
          intro="Clear answers for people searching Las Vegas — and deciding whether Dr. Jan Duffy is the right Berkshire Hathaway HomeServices guide."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Translate insights into a tour plan — consultation, showing, or in-person appointment."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
