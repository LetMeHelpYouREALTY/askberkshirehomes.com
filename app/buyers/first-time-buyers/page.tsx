import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import RealScoutOfficeWidget from "@/components/realscout/RealScoutOfficeWidget";
import HomeFindingQuestions from "@/components/sections/HomeFindingQuestions";
import CalendlyTrio from "@/components/calendly/CalendlyTrio";
import NapStrip from "@/components/sections/NapStrip";
import { agentInfo, agentStats } from "@/lib/site-config";
import {
  getPageImage,
  pageImagePublicPath,
} from "@/lib/route-page-images";
import { getSiteUrl } from "@/lib/site-url";
import { generateFAQSchema } from "@/lib/schema";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title:
    "First-Time Home Buyers Las Vegas | Dr. Jan Duffy · Berkshire Hathaway HomeServices",
  description:
    "How do first-time buyers find a home in Las Vegas? Down payment paths, MLS search, and offer strategy with Dr. Jan Duffy, Berkshire Hathaway HomeServices. Call (702) 842-1192.",
  alternates: { canonical: `${siteUrl}/buyers/first-time-buyers` },
  openGraph: {
    title: "First-Time Home Buyers in Las Vegas | Dr. Jan Duffy · BHHS",
    description:
      "Question-led guidance for first purchases in Las Vegas and Southern Nevada with Berkshire Hathaway HomeServices representation.",
    url: `${siteUrl}/buyers/first-time-buyers`,
  },
};

const faqs = [
  {
    question: "How much down payment do I need for my first home in Las Vegas?",
    answer:
      "It depends on the loan: FHA often starts near 3.5%, many conventional programs near 3%, and eligible VA borrowers may finance with $0 down. Dr. Jan Duffy connects you with lenders who map programs to your credit and reserves before you tour.",
  },
  {
    question: "How do I start a first-time home search with Dr. Jan Duffy?",
    answer:
      "Book a buyer consultation, get a written pre-approval, then filter live MLS inventory on this page. When a home fits budget and commute, schedule a showing — she walks inspections, disclosures, and closing with you.",
  },
  {
    question: "What makes Dr. Jan Duffy different for first-time buyers?",
    answer:
      "She answers process questions before the showing calendar fills up. As a Berkshire Hathaway HomeServices agent licensed since 2008 with 35 years in Las Vegas, she keeps representation personal instead of handing you to a junior after the first call.",
  },
  {
    question: "Can first-time buyers look at new construction and resale?",
    answer:
      "Yes. Dr. Jan Duffy compares builder incentives against resale comps so you see true monthly cost — rate buydowns, upgrades, and HOA dues included — before you lock a lot or write an offer.",
  },
  {
    question:
      "Why hire a Berkshire Hathaway HomeServices agent for a first purchase?",
    answer:
      "You get MLS access, contract review, and a national referral network if family still lives in California or Arizona. Local Las Vegas execution stays with Dr. Jan Duffy from consultation through keys.",
  },
];

const steps = [
  {
    title: "How do I know my budget?",
    body: "Pre-approval first. Know monthly payment, reserves, and closing costs before you fall for a listing photo.",
  },
  {
    title: "How do I choose where to look?",
    body: "Match commute time, HOA rules, square footage, and resale liquidity — not slogans about a neighborhood.",
  },
  {
    title: "How do I write a winning offer?",
    body: "Dr. Jan prices comps, sets contingencies, and negotiates repairs so your first purchase does not become an expensive lesson.",
  },
];

export default function FirstTimeBuyersPage() {
  const faqSchema = generateFAQSchema(faqs);
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "First-Time Home Buyers Las Vegas — Dr. Jan Duffy",
    url: `${siteUrl}/buyers/first-time-buyers`,
    description: metadata.description,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", "h3"],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([webPageSchema, faqSchema]),
        }}
      />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Dr. Jan Duffy · Berkshire Hathaway HomeServices"
          h1="How do first-time buyers find a home in Las Vegas?"
          subhead="Clear steps on down payment, MLS search, and offers — with Dr. Jan Duffy as your Berkshire Hathaway HomeServices guide from consultation to closing."

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All buyer paths", href: "/buyers" }}
        />

        <RealScoutOfficeWidget
          title="Starter-to-move-up inventory — live MLS"
          subtitle="Filter homes in your first-purchase range, then book a showing with Dr. Jan Duffy."
          priceMin="300000"
          priceMax="750000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[16/11] overflow-hidden bg-stone-200 order-2 lg:order-1">
              <Image
                src={pageImagePublicPath("/buyers/first-time-buyers", "section-1")}
                alt={getPageImage("/buyers/first-time-buyers", "section-2").alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What makes Dr. Jan Duffy the right first-purchase agent?
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                First buys fail when nobody explains the calendar: appraisal
                gaps, inspection windows, and HOA docs. Dr. Jan Duffy —
                Berkshire Hathaway HomeServices Nevada Properties — turns those
                into a checklist before you tour. Call{" "}
                <a
                  href={agentInfo.phoneTel}
                  className="font-medium text-slate-900 underline-offset-2 hover:underline"
                >
                  {agentInfo.phone}
                </a>
                .
              </p>
              <p className="text-sm text-slate-500">
                Licensed since {agentStats.servingSince} ·{" "}
                {agentStats.yearsInLasVegas} years in Las Vegas ·{" "}
                {agentStats.volumeClosed} career volume
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-stone-100">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-3">
              How do I go from curiosity to keys?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Three questions every first-time buyer should answer with a
              Berkshire Hathaway HomeServices agent before writing an offer.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step) => (
                <article key={step.title}>
                  <h3 className="font-display text-xl text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-t border-stone-200">
          <div className="container mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                Why Berkshire Hathaway HomeServices for a first home?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Brand reach helps when your lender, title team, or out-of-state
                family needs coordination. Local judgment from Dr. Jan keeps the
                file moving in Las Vegas and Henderson — and supports California
                or Arizona relatives who still need listing help through the
                BHHS network.
              </p>
              <Link
                href="/why-berkshire-hathaway"
                className="text-sm font-semibold text-slate-900 underline-offset-2 hover:underline"
              >
                Why BHHS matters →
              </Link>
            </div>
            <div className="relative aspect-[16/11] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/buyers/first-time-buyers", "section-3")}
                alt={getPageImage("/buyers/first-time-buyers", "hero").alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        <HomeFindingQuestions
          heading="First-time buyer questions Dr. Jan answers every week"
          intro="Direct answers you can use before you book a consultation or a showing."
          items={faqs}
        />

        <CalendlyTrio
          heading="Schedule your first conversation"
          subheading="Start with a buyer consultation, then add a home showing when the shortlist is ready."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
