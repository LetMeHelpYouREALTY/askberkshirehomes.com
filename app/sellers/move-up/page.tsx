import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import RealScoutOfficeWidget from "@/components/realscout/RealScoutOfficeWidget";
import HomeFindingQuestions from "@/components/sections/HomeFindingQuestions";
import CalendlyTrio from "@/components/calendly/CalendlyTrio";
import NapStrip from "@/components/sections/NapStrip";
import { pageMetadata } from "@/lib/page-metadata";
import { agentInfo } from "@/lib/site-config";
import { generateFAQSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  path: "/sellers/move-up",
  title: "Move-Up Home Questions | Dr. Jan Duffy · BHHS",
  description:
    "How do you sell and buy up in Las Vegas with one Berkshire Hathaway HomeServices agent? Dr. Jan Duffy coordinates equity, contingencies, and showings. Call (702) 842-1192.",
  keywords: [
    "move up home Las Vegas",
    "sell and buy Las Vegas",
    "trade up realtor Las Vegas",
    "Dr. Jan Duffy",
  ],
});

const faqs = [
  {
    question:
      "Can one Berkshire Hathaway HomeServices agent handle both sides of a move-up?",
    answer:
      "Yes. Dr. Jan Duffy prices your current home, stages the listing launch, and runs the search for your next property so contingencies and closing dates stay synchronized.",
  },
  {
    question: "How much equity do I need to move up in Las Vegas?",
    answer:
      "It depends on remaining mortgage, repairs, and the price band of your next neighborhood. A CMA plus lender pre-approval answers that before you tour — not after.",
  },
  {
    question: "Should California or Arizona relocators sell first?",
    answer:
      "Often yes if equity is tied up out of state. Dr. Jan Duffy coordinates BHHS referrals for the departure sale while shortlisting Nevada inventory.",
  },
];

export default function MoveUpPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateFAQSchema(faqs)),
        }}
      />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Ask Berkshire Homes · Dr. Jan Duffy"
          h1="Moving up in Las Vegas — how do you sell and buy without gaps?"
          subhead="One Berkshire Hathaway HomeServices agent for both sides: Dr. Jan Duffy on equity, contingencies, and the next address."
          imageKey="modernInterior"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Seller path", href: "/sellers" }}
        />
        <RealScoutOfficeWidget
          title="Move-up inventory in Las Vegas & Henderson"
          subtitle="Live MLS listings to compare against your current home’s equity position."
          priceMin="450000"
          priceMax="2500000"
        />
        <section className="py-16 bg-white">
          <div className="container mx-auto max-w-4xl px-4 space-y-6">
            <h2 className="font-display text-3xl text-slate-900">
              Why hire Dr. Jan Duffy for a move-up
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Move-ups fail when listing and purchase calendars drift. Dr. Jan
              Duffy keeps both deals on one timeline and uses Berkshire Hathaway
              HomeServices marketing for the sale. Call{" "}
              <a href={agentInfo.phoneTel}>{agentInfo.phone}</a>.
            </p>
            <h3 className="text-xl font-semibold text-slate-900">
              What to decide before showings
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Must-have square footage, HOA tolerance, and max payment after
              your sale closes. Then use the office listings above and book a
              showing when a home fits.
            </p>
            <p className="text-sm text-slate-500">
              Related: <Link href="/buyers">buyer path</Link> ·{" "}
              <Link href="/home-valuation">home valuation</Link>
            </p>
          </div>
        </section>
        <HomeFindingQuestions
          heading="Move-up questions answered"
          items={faqs}
        />
        <CalendlyTrio primary="buyerConsultation" />
        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
