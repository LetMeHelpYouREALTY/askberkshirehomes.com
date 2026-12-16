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
  path: "/sellers/relocation",
  title: "Selling for Relocation | Dr. Jan Duffy · BHHS",
  description:
    "Selling a Las Vegas home for a California, Arizona, or out-of-state move? Dr. Jan Duffy coordinates listing strategy and BHHS referrals. Call (702) 842-1192.",
  keywords: [
    "sell home for relocation Las Vegas",
    "California move sell Las Vegas",
    "Arizona relocation realtor",
    "Berkshire Hathaway HomeServices seller",
  ],
});

const faqs = [
  {
    question:
      "I am leaving Nevada — can Dr. Jan Duffy still sell my Las Vegas home?",
    answer:
      "Yes. Remote listing updates, electronic documents, and scheduled showings keep the sale moving while you settle in California, Arizona, or elsewhere.",
  },
  {
    question:
      "How does Berkshire Hathaway HomeServices help cross-state moves?",
    answer:
      "BHHS referrals connect you to agents in your destination market while Dr. Jan Duffy runs the Nevada listing — one network, clear handoffs.",
  },
  {
    question: "Should I list before accepting a job offer timeline?",
    answer:
      "Often a CMA and prep plan come first. Listing launch timing follows your lease-end or report date so you are not carrying two homes longer than needed.",
  },
];

export default function SellerRelocationPage() {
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
          h1="Selling because you are relocating — what is the first question?"
          subhead="Timeline, pricing, and Berkshire Hathaway HomeServices referrals answered by Dr. Jan Duffy for California, Arizona, and beyond."
          imageKey="desertEstate"
          primaryCta={{
            label: "Book Listing Appointment",
            calendly: "appointment",
          }}
          secondaryCta={{ label: "Buyer relocation", href: "/relocation" }}
        />
        <RealScoutOfficeWidget
          title="What buyers are shopping while you sell"
          subtitle="See live Las Vegas inventory so your pricing and staging match current competition."
          priceMin="350000"
          priceMax="2000000"
        />
        <section className="py-16 bg-white">
          <div className="container mx-auto max-w-4xl px-4 space-y-6">
            <h2 className="font-display text-3xl text-slate-900">
              Relocation sellers hire Dr. Jan Duffy for coordination
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Leaving the valley does not mean losing control of the listing.
              Dr. Jan Duffy runs showings, negotiations, and closing while BHHS
              helps on the destination side. Call{" "}
              <a href={agentInfo.phoneTel}>{agentInfo.phone}</a>.
            </p>
            <h3 className="text-xl font-semibold text-slate-900">
              Related paths
            </h3>
            <p className="text-slate-600">
              <Link href="/buyers/california-relocator">
                California relocators buying here
              </Link>{" "}
              · <Link href="/sellers">seller services</Link>
            </p>
          </div>
        </section>
        <HomeFindingQuestions
          heading="Relocation sale questions"
          items={faqs}
        />
        <CalendlyTrio primary="appointment" />
        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
