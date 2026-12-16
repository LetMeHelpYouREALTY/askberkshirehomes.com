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
  path: "/sellers/downsizing",
  title: "Downsizing Questions Answered | Dr. Jan Duffy · BHHS",
  description:
    "How do you downsize in Las Vegas without leaving money on the table? Dr. Jan Duffy, Berkshire Hathaway HomeServices, guides equity, timing, and the next home. Call (702) 842-1192.",
  keywords: [
    "downsizing Las Vegas",
    "sell large home Las Vegas",
    "55 plus next home Las Vegas",
    "Dr. Jan Duffy listing agent",
  ],
});

const faqs = [
  {
    question: "What questions should downsizers ask before listing?",
    answer:
      "Net proceeds after commissions and repairs, HOA rules on the next property, and whether you sell first or buy first. Dr. Jan Duffy maps both paths with Berkshire Hathaway HomeServices support.",
  },
  {
    question:
      "Can Dr. Jan Duffy help me find a smaller Las Vegas home while selling?",
    answer:
      "Yes. She coordinates listing timing with your next purchase — including 55+ communities — so contingencies and closing dates stay aligned.",
  },
  {
    question: "Why use a Berkshire Hathaway HomeServices agent to downsize?",
    answer:
      "You get local pricing discipline plus brand reach for California and Arizona buyers scanning Nevada inventory — with one agent who stays on both sides of your move.",
  },
];

export default function DownsizingPage() {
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
          h1="Ready to downsize in Las Vegas — what should you ask first?"
          subhead="Equity, timing, and the next address answered by Dr. Jan Duffy, Berkshire Hathaway HomeServices Nevada Properties."
          imageKey="classicHome"
          primaryCta={{
            label: "Book In-Person Appointment",
            calendly: "appointment",
          }}
          secondaryCta={{ label: "Seller guide", href: "/sellers" }}
        />
        <RealScoutOfficeWidget
          title="Homes that fit a downsized footprint"
          subtitle="Browse Las Vegas and Henderson inventory while Dr. Jan prices your current home."
          priceMin="250000"
          priceMax="1200000"
        />
        <section className="py-16 bg-white">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="font-display text-3xl text-slate-900 mb-4">
              How Dr. Jan Duffy runs a downsizing sale
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Start with a CMA on your current home, then shortlist
              lower-maintenance options — condos, patio homes, or 55+
              communities — before you list. Call{" "}
              <a href={agentInfo.phoneTel}>{agentInfo.phone}</a> or{" "}
              <Link href="/home-valuation">request a valuation</Link>.
            </p>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Sell first or buy first?
            </h3>
            <p className="text-slate-600 leading-relaxed">
              The right order depends on equity, rate environment, and how
              competitive your next neighborhood is. Dr. Jan Duffy lays out both
              timelines in plain numbers.
            </p>
          </div>
        </section>
        <HomeFindingQuestions
          heading="Downsizing questions buyers and sellers ask"
          intro="Straight answers before you list a larger home or tour a smaller one."
          items={faqs}
        />
        <CalendlyTrio
          heading="Schedule your downsizing strategy"
          subheading="In-person appointment for listing plans, buyer consultation for the next home, showing when you are ready to tour."
          primary="appointment"
        />
        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
