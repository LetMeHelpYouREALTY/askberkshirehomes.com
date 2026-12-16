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
import { agentInfo, officeInfo } from "@/lib/site-config";
import {
  gbpFAQs,
  generateLocalBusinessSchema,
  generateFAQSchema,
} from "@/lib/gbp-schema";

export const metadata: Metadata = pageMetadata({
  path: "/google-business",
  title: "Google Business Profile | Dr. Jan Duffy · BHHS Las Vegas",
  description:
    "Find Dr. Jan Duffy on Google Business Profile — Berkshire Hathaway HomeServices Nevada Properties, Las Vegas. Hours, map, reviews, and home-finding questions. Call (702) 842-1192.",
  keywords: [
    "Dr. Jan Duffy Google",
    "Las Vegas realtor Google Business",
    "Berkshire Hathaway HomeServices Las Vegas",
  ],
});

const faqs = (gbpFAQs || [])
  .slice(0, 6)
  .map((f: { question: string; answer: string }) => ({
    question: f.question,
    answer: f.answer,
  }));

const fallbackFaqs = [
  {
    question:
      "Where is Dr. Jan Duffy’s Berkshire Hathaway HomeServices office?",
    answer: `${officeInfo.address.full}. Call ${agentInfo.phone} to schedule a consultation.`,
  },
  {
    question: "What markets does the Google Business Profile cover?",
    answer:
      "Las Vegas, Henderson, and Summerlin primary service areas, with guidance for California and Arizona relocators searching Nevada homes.",
  },
];

const faqItems = faqs.length ? faqs : fallbackFaqs;

export default function GoogleBusinessPage() {
  const schemas = [generateLocalBusinessSchema(), generateFAQSchema(faqItems)];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Ask Berkshire Homes · Dr. Jan Duffy"
          h1="Looking for Dr. Jan Duffy on Google — what should you verify?"
          subhead="Match NAP, hours, and reviews to Berkshire Hathaway HomeServices Nevada Properties before you book a home search consultation."
          imageKey="agentPortrait"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Contact page", href: "/contact" }}
        />
        <RealScoutOfficeWidget
          title="Start your MLS search after you verify the profile"
          subtitle="Live office listings from Dr. Jan Duffy — then schedule a showing or appointment."
        />
        <section className="py-16 bg-white">
          <div className="container mx-auto max-w-4xl px-4 space-y-6">
            <h2 className="font-display text-3xl text-slate-900">
              NAP that should match Google Business Profile
            </h2>
            <p className="text-slate-600 leading-relaxed">
              {agentInfo.name}, {agentInfo.title} · {agentInfo.brokerage}
              <br />
              {officeInfo.address.full}
              <br />
              <a href={agentInfo.phoneTel}>{agentInfo.phone}</a>
            </p>
            <h3 className="text-xl font-semibold text-slate-900">
              Why this page exists
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Local SEO and GEO depend on consistent name, address, and phone.
              Use this page with your Google listing to confirm you are
              contacting the Berkshire Hathaway HomeServices agent who will run
              your Las Vegas, Nevada, California, or Arizona home search.
            </p>
            <p className="text-sm text-slate-500">
              <Link href="/about">About Dr. Jan</Link> ·{" "}
              <Link href="/faq">FAQ</Link>
            </p>
          </div>
        </section>
        <HomeFindingQuestions
          heading="Questions people ask from Google"
          items={faqItems}
        />
        <CalendlyTrio primary="buyerConsultation" />
        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
