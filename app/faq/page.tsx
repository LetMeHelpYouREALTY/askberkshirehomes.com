import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import RealScoutOfficeWidget from "@/components/realscout/RealScoutOfficeWidget";
import CalendlyTrio from "@/components/calendly/CalendlyTrio";
import NapStrip from "@/components/sections/NapStrip";
import SchemaScript from "@/components/SchemaScript";
import { pageMetadata } from "@/lib/page-metadata";
import { agentInfo, coreHomeFindingFaqs, officeInfo } from "@/lib/site-config";
import {
  getPageImage,
  pageImagePublicPath,
} from "@/lib/route-page-images";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
  combineSchemas,
} from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title: "Home Finding FAQ | Dr. Jan Duffy · Berkshire Hathaway HomeServices",
  description:
    "FAQ on finding a home with Dr. Jan Duffy — Las Vegas, Nevada, California, and Arizona buyers, Berkshire Hathaway HomeServices representation, buying, selling, and scheduling. Call (702) 842-1192.",
  keywords: [
    "Las Vegas real estate FAQ",
    "Berkshire Hathaway HomeServices questions",
    "Dr. Jan Duffy FAQ",
    "buying a home Las Vegas",
  ],
});

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "FAQ", url: "/faq" },
];

const faqCategories = [
  {
    title: "Hiring Dr. Jan Duffy & Berkshire Hathaway HomeServices",
    faqs: [
      ...coreHomeFindingFaqs.map((item) => ({
        q: item.question,
        a: item.answer,
      })),
      {
        q: "Does using a Berkshire Hathaway HomeServices agent cost more?",
        a: "Commission rates are negotiable and comparable across brokerages. The value is marketing reach, referral coordination, and an agent — Dr. Jan Duffy — who stays on your strategy, not a handoff after the first call.",
      },
    ],
  },
  {
    title: "Buying a home in Las Vegas & Nevada",
    faqs: [
      {
        q: "How long does the home buying process take?",
        a: "Typically 30–45 days from offer acceptance to closing. Cash purchases can close in as little as 7–14 days. Timeline depends on financing, inspections, and contingencies.",
      },
      {
        q: "Do I need a pre-approval before looking at homes?",
        a: "A pre-approval letter clarifies budget and strengthens offers. Dr. Jan Duffy can connect you with local lenders during or after your buyer consultation.",
      },
      {
        q: "How much do I need for a down payment?",
        a: "Requirements vary by loan type: FHA often 3.5%, conventional commonly 3–20%, and some VA programs may allow 0% down. Confirm current program rules with your lender.",
      },
      {
        q: "Does Dr. Jan help with new construction?",
        a: "Yes. She provides buyer representation on new construction from major builders when the builder pays the cooperating commission — so you keep advocacy on upgrades, contracts, and closing timeline.",
      },
    ],
  },
  {
    title: "Selling & home value questions",
    faqs: [
      {
        q: "What is my home worth in today’s market?",
        a: "Value depends on location, condition, square footage, lot attributes, and recent comparable sales. Dr. Jan Duffy provides a free CMA using current MLS data — more precise than automated estimates.",
      },
      {
        q: "How long will it take to sell my home?",
        a: "Well-priced Las Vegas homes have recently averaged near 28 days on market; luxury segments often take longer. Pricing strategy is the largest controllable factor.",
      },
      {
        q: "How does Dr. Jan market a listing?",
        a: "Professional photography, MLS syndication, Berkshire Hathaway HomeServices brand exposure, targeted digital outreach, and nationwide referral visibility for relocation buyers.",
      },
    ],
  },
  {
    title: "California & Arizona relocation",
    faqs: [
      {
        q: "Can Dr. Jan Duffy help if I am relocating from California or Arizona?",
        a: "Yes. She regularly guides CA and AZ buyers through Nevada taxes, HOA documents, and neighborhood fit, and uses Berkshire Hathaway HomeServices referrals when you still need listing support in your current state.",
      },
      {
        q: "Which Las Vegas areas do relocators compare most often?",
        a: "Summerlin, Henderson (including Green Valley and Inspirada), Centennial Hills, and Southern Highlands come up often for commute patterns, amenities, and home styles. Dr. Jan matches streets to your budget and daily logistics — not generic labels.",
      },
      {
        q: "How does Nevada cost of living compare for California movers?",
        a: "Many relocators cite no state income tax and lower housing costs versus coastal California metros. Run your own tax and HOA numbers — Dr. Jan helps with housing math, not tax advice.",
      },
    ],
  },
  {
    title: "Scheduling & working together",
    faqs: [
      {
        q: "How do I contact Dr. Jan Duffy?",
        a: `Call or text ${agentInfo.phone}, email ${agentInfo.email}, or book Calendly for a buyer consultation, home showing, or in-person appointment. Office: ${officeInfo.address.full}.`,
      },
      {
        q: "What areas does Dr. Jan cover?",
        a: "Primary coverage is Las Vegas, Henderson, Summerlin, Green Valley, North Las Vegas, Southern Highlands, Skye Canyon, Centennial Hills, The Ridges, and surrounding Southern Nevada communities, with BHHS coordination for California and Arizona.",
      },
    ],
  },
];

const allFaqs = faqCategories.flatMap((category) =>
  category.faqs.map((faq) => ({
    question: faq.q,
    answer: faq.a,
  })),
);

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateWebPageSchema({
    name: "Home Finding FAQ — Dr. Jan Duffy",
    description:
      "FAQ about finding a home with Dr. Jan Duffy and Berkshire Hathaway HomeServices across Las Vegas, Nevada, California, and Arizona.",
    url: "/faq",
    dateModified: "2026-03-16",
  }),
  generateFAQSchema(allFaqs),
);

export default function FAQPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="faq-page-schema" />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Dr. Jan Duffy · Berkshire Hathaway HomeServices"
          h1="What do buyers ask before they hire a home-finding agent?"
          subhead="Direct FAQ answers for Las Vegas, Nevada, California, and Arizona home searches with Dr. Jan Duffy — no fluff, Fair Housing compliant."

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Contact", href: "/contact" }}
        />

        <RealScoutOfficeWidget
          title="Turn FAQ answers into a live shortlist"
          subtitle="Browse Berkshire Hathaway HomeServices office listings, then book a showing when a home fits."
          priceMin="400000"
          priceMax="8000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why these FAQs are written as questions first
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Home finding is a Q&A sport: price, timing, HOA rules,
                relocation logistics, and which Berkshire Hathaway HomeServices
                agent will walk the deal. Use the categories below, then book
                time with Dr. Jan Duffy at {agentInfo.phone}.
              </p>
            </div>
            <div className="relative aspect-[16/11] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/faq", "section-1")}
                alt={getPageImage("/faq", "section-2").alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        <div className="pb-8 bg-stone-50">
          <div className="container mx-auto max-w-4xl px-4 space-y-14 py-16">
            {faqCategories.map((category) => (
              <section key={category.title}>
                <h2 className="font-display text-2xl md:text-3xl text-slate-900 mb-6 pb-2 border-b border-stone-200">
                  {category.title}
                </h2>
                <div className="space-y-8">
                  {category.faqs.map((faq) => (
                    <article
                      key={faq.q}
                      className="border-t border-stone-200 pt-6 first:border-t-0 first:pt-0"
                    >
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">
                        {faq.q}
                      </h3>
                      <p className="text-slate-700 leading-relaxed">{faq.a}</p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <section className="relative py-20 text-white overflow-hidden">
          <Image
            src={pageImagePublicPath("/faq", "section-3")}
            alt={getPageImage("/faq", "hero").alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/75" aria-hidden />
          <div className="relative z-10 container mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              Still have a question?
            </h2>
            <p className="text-stone-200 mb-8">
              Call{" "}
              <a
                href={agentInfo.phoneTel}
                className="text-amber-100 underline-offset-2 hover:underline"
              >
                {agentInfo.phone}
              </a>{" "}
              or book a consultation below.
            </p>
            <Link
              href="/contact"
              className="inline-flex bg-amber-100 text-slate-900 px-6 py-3 text-sm font-semibold no-underline hover:bg-white"
            >
              Go to contact
            </Link>
          </div>
        </section>

        <CalendlyTrio
          heading="Book time instead of guessing"
          subheading="Buyer consultation, home showing, or in-person appointment — pick the meeting that matches your question."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
