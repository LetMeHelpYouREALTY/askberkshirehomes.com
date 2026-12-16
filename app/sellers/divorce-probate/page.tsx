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
  path: "/sellers/divorce-probate",
  title: "Divorce & Probate Home Sales | Dr. Jan Duffy · BHHS",
  description:
    "Need to sell a Las Vegas home during divorce or probate? Dr. Jan Duffy provides discreet Berkshire Hathaway HomeServices guidance. Call (702) 842-1192.",
  keywords: [
    "divorce home sale Las Vegas",
    "probate real estate Las Vegas",
    "estate sale realtor Nevada",
    "Dr. Jan Duffy",
  ],
});

const faqs = [
  {
    question:
      "Can Dr. Jan Duffy coordinate with attorneys on a divorce or probate sale?",
    answer:
      "Yes. She works with your counsel on timelines, court or stipulation requirements, and clean contract language while keeping communications professional and discreet.",
  },
  {
    question: "How is pricing handled when co-owners disagree?",
    answer:
      "A written CMA with recent comps anchors the conversation. Berkshire Hathaway HomeServices process and documentation help keep decisions evidence-based.",
  },
  {
    question: "How do I start privately?",
    answer:
      "Book a private conversation or in-person appointment, or call (702) 842-1192. Share only what you are ready to share — strategy comes first.",
  },
];

export default function DivorceProbatePage() {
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
          h1="Divorce or probate sale — who should guide the listing?"
          subhead="Discreet, process-driven representation from Dr. Jan Duffy at Berkshire Hathaway HomeServices Nevada Properties."
          imageKey="mission"
          primaryCta={{
            label: "Book Private Appointment",
            calendly: "appointment",
          }}
          secondaryCta={{ label: "Contact", href: "/contact" }}
        />
        <RealScoutOfficeWidget
          title="Market context while you plan the sale"
          subtitle="Live listings help set expectations for timing and price — without rushing your legal process."
          priceMin="300000"
          priceMax="2000000"
        />
        <section className="py-16 bg-white">
          <div className="container mx-auto max-w-4xl px-4 space-y-6">
            <h2 className="font-display text-3xl text-slate-900">
              Why hire Dr. Jan Duffy for sensitive sales
            </h2>
            <p className="text-slate-600 leading-relaxed">
              These transactions need clear documentation, calm communication,
              and realistic pricing. Dr. Jan Duffy keeps the real estate track
              moving while your legal team handles the rest. Call{" "}
              <a href={agentInfo.phoneTel}>{agentInfo.phone}</a>.
            </p>
            <h3 className="text-xl font-semibold text-slate-900">Next steps</h3>
            <p className="text-slate-600">
              <Link href="/home-valuation">Request a valuation</Link> ·{" "}
              <Link href="/sellers">Seller overview</Link>
            </p>
          </div>
        </section>
        <HomeFindingQuestions heading="Sensitive-sale questions" items={faqs} />
        <CalendlyTrio primary="appointment" />
        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
