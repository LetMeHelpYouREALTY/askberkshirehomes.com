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
import {
  agentInfo,
  coreHomeFindingFaqs,
  officeInfo,
  siteConfig,
  uniquenessPoints,
  serviceMarkets,
  agentStats,
} from "@/lib/site-config";
import {
  getPageImage,
  pageImagePublicPath,
} from "@/lib/route-page-images";
import { getSiteUrl } from "@/lib/site-url";
import { generateFAQSchema } from "@/lib/schema";
import { openGraphFields, twitterCardFields } from "@/lib/share-metadata";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: siteConfig.pageTitle,
  description: siteConfig.description,
  alternates: { canonical: siteUrl },
  openGraph: openGraphFields({
    title: siteConfig.pageTitle,
    description: siteConfig.description,
    url: siteUrl,
    siteName: `${siteConfig.name} · Dr. Jan Duffy`,
  }),
  twitter: twitterCardFields(siteConfig.pageTitle, siteConfig.description),
};

const homepageFaqs = [
  ...coreHomeFindingFaqs,
  {
    question: "Which markets does Dr. Jan Duffy cover for home searches?",
    answer:
      "Primary focus is Las Vegas and Southern Nevada, with Berkshire Hathaway HomeServices coordination for California and Arizona clients who are relocating or comparing markets across state lines.",
  },
  {
    question: "How quickly can I tour a home after we talk?",
    answer:
      "After a buyer consultation, you can book a home showing for a specific address or an in-person office appointment to refine the shortlist. Same-week tours are common when financing readiness and criteria are clear.",
  },
];

export default function Home() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}/#webpage`,
    name: siteConfig.h1,
    url: siteUrl,
    description: siteConfig.description,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#agent` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", "h3"],
    },
  };

  const faqSchema = generateFAQSchema(homepageFaqs);

  return (
    <>
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Ask Berkshire Homes · Dr. Jan Duffy"
          h1={siteConfig.h1}
          subhead="Hyper-focused answers for buyers searching Las Vegas, Nevada, California, and Arizona — with Berkshire Hathaway HomeServices representation that stays personal."

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Browse luxury homes", href: "/luxury-homes" }}
        />

        <RealScoutOfficeWidget
          title="Live office listings — start the search now"
          subtitle="MLS homes for sale through Dr. Jan Duffy’s Berkshire Hathaway HomeServices office. Filter, shortlist, then schedule a showing."
          priceMin="500000"
          priceMax="8000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why home buyers hire Dr. Jan Duffy
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Finding a home is a series of sharp questions: price, timing,
                HOA rules, commute, and which Berkshire Hathaway HomeServices
                agent will actually walk the deal with you. Dr. Jan Duffy is
                that agent for Las Vegas — and the bridge for California and
                Arizona relocations.
              </p>
              <ul className="space-y-6">
                {uniquenessPoints.map((point) => (
                  <li key={point.title}>
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">
                      {point.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {point.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/", "section-1")}
                alt={getPageImage("/", "section-2").alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-stone-100">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-3">
              Markets we answer questions for
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl">
              One agent, four geographies of intent — local Las Vegas execution
              plus Berkshire Hathaway HomeServices reach when your search
              crosses state lines.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {serviceMarkets.map((market) => (
                <article
                  key={market.slug}
                  className="bg-white border border-stone-200 p-6"
                >
                  <h3 className="font-display text-xl text-slate-900 mb-2">
                    {market.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {market.focus}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24 text-white overflow-hidden">
          <Image
            src={pageImagePublicPath("/", "section-3")}
            alt={getPageImage("/", "hero").alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/75" aria-hidden />
          <div className="relative z-10 container mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              Berkshire Hathaway HomeServices. Local judgment from Dr. Jan.
            </h2>
            <p className="text-stone-200 mb-8 leading-relaxed">
              Licensed since {agentStats.servingSince} ·{" "}
              {agentStats.yearsInLasVegas} years in Las Vegas ·{" "}
              {agentStats.volumeClosed} career sales volume. Call{" "}
              <a
                href={agentInfo.phoneTel}
                className="text-amber-100 underline-offset-2 hover:underline"
              >
                {agentInfo.phone}
              </a>{" "}
              or book below.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/why-berkshire-hathaway"
                className="inline-flex bg-amber-100 text-slate-900 px-6 py-3 text-sm font-semibold no-underline hover:bg-white"
              >
                Why BHHS matters
              </Link>
              <Link
                href="/buyers"
                className="inline-flex border border-white/40 px-6 py-3 text-sm font-semibold no-underline hover:bg-white/10"
              >
                Buyer path
              </Link>
            </div>
          </div>
        </section>

        <HomeFindingQuestions items={homepageFaqs} />

        <section className="py-16 bg-white border-t border-stone-200">
          <div className="container mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
            <div className="relative aspect-[16/11] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/", "section-1")}
                alt={getPageImage("/", "section-2").alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                What happens after you ask the first question
              </h2>
              <ol className="space-y-4 text-slate-700">
                <li>
                  <h3 className="font-semibold text-slate-900">
                    1. Buyer consultation
                  </h3>
                  <p className="text-sm mt-1">
                    Align budget, neighborhoods, and timeline — including CA or
                    AZ move logistics.
                  </p>
                </li>
                <li>
                  <h3 className="font-semibold text-slate-900">
                    2. MLS shortlist via RealScout
                  </h3>
                  <p className="text-sm mt-1">
                    Use the office listings above, then refine with Dr. Jan’s
                    market read.
                  </p>
                </li>
                <li>
                  <h3 className="font-semibold text-slate-900">
                    3. Showing or office appointment
                  </h3>
                  <p className="text-sm mt-1">
                    Tour homes or sit down at {officeInfo.address.city} to lock
                    offer strategy.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <CalendlyTrio
          heading="Use all three ways to work with Dr. Jan"
          subheading="Buyer consultation for strategy, home showing for tours, in-person appointment for deep planning — each Calendly path is live."
          primary="buyerConsultation"
        />

        <NapStrip />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([webPageSchema, faqSchema]),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
