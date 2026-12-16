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
import { agentInfo, agentStats, uniquenessPoints } from "@/lib/site-config";
import {
  getPageImage,
  pageImagePublicPath,
} from "@/lib/route-page-images";
import { getSiteUrl } from "@/lib/site-url";
import { generateFAQSchema } from "@/lib/schema";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title:
    "Luxury Homes Las Vegas | Dr. Jan Duffy · Berkshire Hathaway HomeServices",
  description:
    "How do you find a $1M+ home in Las Vegas? Private tours, comps, and BHHS representation with Dr. Jan Duffy in Summerlin, Henderson, and beyond. Call (702) 842-1192.",
  alternates: { canonical: `${siteUrl}/buyers/luxury-homes-las-vegas` },
  openGraph: {
    title: "Luxury Home Finding in Las Vegas | Dr. Jan Duffy · BHHS",
    description:
      "Question-led luxury buyer guidance for The Ridges, MacDonald Highlands, Southern Highlands, and Strip-adjacent estates.",
    url: `${siteUrl}/buyers/luxury-homes-las-vegas`,
  },
};

const faqs = [
  {
    question: "How do I find luxury homes in Las Vegas with Dr. Jan Duffy?",
    answer:
      "Start with a buyer consultation to lock budget and privacy preferences, search live MLS luxury inventory through RealScout office listings, then schedule private showings. She prices comps and negotiates under Berkshire Hathaway HomeServices representation.",
  },
  {
    question: "What luxury areas does Dr. Jan Duffy cover?",
    answer:
      "Primary focus includes The Ridges and Summerlin estates, MacDonald Highlands and Ascaya in Henderson, Southern Highlands, and select Strip-corridor residences — plus BHHS coordination when California or Arizona buyers compare markets.",
  },
  {
    question:
      "Why hire a Berkshire Hathaway HomeServices agent for a luxury purchase?",
    answer:
      "Luxury files need discretion, accurate comps, and a brand that sellers’ counsel recognize. Dr. Jan Duffy keeps strategy and showings with one agent instead of a call-center handoff.",
  },
  {
    question: "What makes Dr. Jan Duffy different for $1M+ buyers?",
    answer:
      "Questions first: HOA reserves, view corridors, remodel history, and exit liquidity. Licensed since 2008 with 35 years in Las Vegas and $127M+ career volume, she treats luxury as process — not brochure language.",
  },
];

const areas = [
  {
    name: "The Ridges / Summerlin",
    body: "Custom estates and Red Rock views — ask about lot orientation, golf adjacency, and recent closed comps before you tour.",
  },
  {
    name: "MacDonald Highlands / Ascaya",
    body: "Hillside architecture and Strip sightlines in Henderson — verify CC&Rs, build quality, and insurance before writing a number.",
  },
  {
    name: "Southern Highlands",
    body: "Guard-gated villages and championship golf — match village rules and square footage to how you actually live.",
  },
];

export default function LuxuryHomesLasVegasBuyersPage() {
  const faqSchema = generateFAQSchema(faqs);
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Luxury Homes Las Vegas — Dr. Jan Duffy",
    url: `${siteUrl}/buyers/luxury-homes-las-vegas`,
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
          h1="How do you find the right luxury home in Las Vegas?"
          subhead="Private tours, street-level comps, and Berkshire Hathaway HomeServices representation for $1M+ buyers — including California and Arizona relocators."

          primaryCta={{
            label: "Book Luxury Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Luxury homes hub", href: "/luxury-homes" }}
        />

        <RealScoutOfficeWidget
          title="Luxury MLS inventory — search with Dr. Jan"
          subtitle="$1M+ homes for sale through Berkshire Hathaway HomeServices. Filter, shortlist, then request a private showing."
          priceMin="1000000"
          priceMax="15000000"
          sortOrder="PRICE_HIGH"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why luxury buyers hire Dr. Jan Duffy
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                At seven figures, a wrong HOA read or a soft comparable costs
                real money. Dr. Jan Duffy keeps offer strategy, privacy, and
                showings under one Berkshire Hathaway HomeServices relationship.
                Call{" "}
                <a
                  href={agentInfo.phoneTel}
                  className="font-medium text-slate-900 underline-offset-2 hover:underline"
                >
                  {agentInfo.phone}
                </a>
                .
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
                src={pageImagePublicPath("/buyers/luxury-homes-las-vegas", "section-1")}
                alt={getPageImage("/buyers/luxury-homes-las-vegas", "section-2").alt}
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
              Where should I look for $1M+ homes?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Start with fit questions — view, lot, HOA, and exit — then tour
              with a shortlist, not a marathon.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {areas.map((area) => (
                <article key={area.name}>
                  <h3 className="font-display text-xl text-slate-900 mb-2">
                    {area.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {area.body}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-10 text-sm text-slate-500">
              Prefer the broader luxury overview?{" "}
              <Link
                href="/luxury-homes"
                className="font-semibold text-slate-900 underline-offset-2 hover:underline"
              >
                Visit the luxury homes page
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="relative py-20 text-white overflow-hidden">
          <Image
            src={pageImagePublicPath("/buyers/luxury-homes-las-vegas", "section-3")}
            alt={getPageImage("/buyers/luxury-homes-las-vegas", "hero").alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/75" aria-hidden />
          <div className="relative z-10 container mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-display text-3xl md:text-4xl mb-4">
              Discretion. Comps. Berkshire Hathaway HomeServices.
            </h2>
            <p className="text-stone-200 leading-relaxed">
              {agentStats.volumeClosed} career volume · Licensed since{" "}
              {agentStats.servingSince} · Showings by appointment only when you
              prefer privacy.
            </p>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Luxury home-finding questions"
          intro="Answers for buyers searching $1M+ inventory in Las Vegas with a Berkshire Hathaway HomeServices agent."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book a private conversation"
          subheading="Buyer consultation for criteria, home showing for estates on your shortlist, office appointment for offer strategy."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
