import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import LuxuryContentSection from "@/components/sections/LuxuryContentSection";
import RealScoutOfficeWidget from "@/components/realscout/RealScoutOfficeWidget";
import CalendlyTrio from "@/components/calendly/CalendlyTrio";
import NapStrip from "@/components/sections/NapStrip";
import { GLOSSARY_TERMS } from "@/lib/glossary-terms";
import { pageMetadata } from "@/lib/page-metadata";
import { agentInfo } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
  path: "/glossary",
  title:
    "Nevada Home-Buying Terms | Dr. Jan Duffy, Berkshire Hathaway HomeServices",
  description:
    "SID/LID, SRPD, earnest money, HOA resale — Nevada real estate terms for Las Vegas buyers with Dr. Jan Duffy. Call (702) 842-1192.",
  keywords: [
    "Nevada real estate glossary",
    "Las Vegas real estate terms",
    "Berkshire Hathaway HomeServices buyer agent",
  ],
});

export default function GlossaryIndexPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Dr. Jan Duffy · Berkshire Hathaway HomeServices"
          h1="What do Nevada contract terms mean when you are finding a home?"
          subhead="Plain-language definitions for Las Vegas buyers — so SRPD, SID/LID, and HOA language does not slow your Berkshire Hathaway HomeServices search."
          imageKey="story"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Buyer FAQ", href: "/faq" }}
        />

        <RealScoutOfficeWidget
          title="Search homes while you learn the terms"
          subtitle="Live MLS through Dr. Jan Duffy’s Berkshire Hathaway HomeServices office — then ask questions in a buyer consultation."
          priceMin="350000"
          priceMax="3000000"
        />

        <LuxuryContentSection
          h2="Why a glossary belongs in your home search"
          imageKey="mission"
        >
          <p>
            Nevada purchase agreements reference assessments, disclosures, and
            HOA packages that affect cash to close. Dr. Jan Duffy explains each
            term for your deal — not in the abstract — so you know why Berkshire
            Hathaway HomeServices representation matters before you tour.
          </p>
        </LuxuryContentSection>

        <section className="py-16 bg-stone-50 border-y border-stone-200">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-display text-3xl text-slate-900 mb-4">
              Browse terms
            </h2>
            <p className="text-slate-600 mb-8">
              Call{" "}
              <a
                href={agentInfo.phoneTel}
                className="font-medium text-slate-900"
              >
                {agentInfo.phone}
              </a>{" "}
              for deal-specific guidance.
            </p>
            <ul className="space-y-4">
              {GLOSSARY_TERMS.map((term) => (
                <li key={term.slug}>
                  <Link
                    href={`/glossary/${term.slug}`}
                    className="block border border-stone-200 bg-white p-5 hover:border-amber-800/30 no-underline"
                  >
                    <span className="text-lg font-semibold text-slate-900">
                      {term.term}
                    </span>
                    <p className="text-slate-600 mt-1 text-sm">
                      {term.shortDefinition}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CalendlyTrio primary="buyerConsultation" />
        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
