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
  agentStats,
  coreHomeFindingFaqs,
  uniquenessPoints,
} from "@/lib/site-config";
import {
  getPageImage,
  pageImagePublicPath,
} from "@/lib/route-page-images";
import { getSiteUrl } from "@/lib/site-url";
import { generateFAQSchema } from "@/lib/schema";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title:
    "Find a Home in Las Vegas with Dr. Jan Duffy | Berkshire Hathaway HomeServices",
  description:
    "How do you find the right home in Las Vegas, Nevada, California, or Arizona? Work with Dr. Jan Duffy, Berkshire Hathaway HomeServices. Buyer consultation: (702) 842-1192.",
  alternates: { canonical: `${siteUrl}/buyers` },
  openGraph: {
    title: "Home-Finding Guidance for Las Vegas Buyers | Dr. Jan Duffy · BHHS",
    description:
      "Question-led buyer representation for Las Vegas and cross-state searches into California and Arizona with Berkshire Hathaway HomeServices.",
    url: `${siteUrl}/buyers`,
  },
};

const buyerFaqs = [
  ...coreHomeFindingFaqs,
  {
    question: "How do I buy a home in Las Vegas without overpaying?",
    answer:
      "Get pre-approved, define must-haves before touring, and let Dr. Jan Duffy price comps against recent closed sales on the same street — not just the zip code. She structures offers so you compete without writing a blank check.",
  },
  {
    question: "Does hiring a buyer’s agent cost me extra?",
    answer:
      "Buyer representation is negotiated in the offer. Dr. Jan Duffy explains compensation up front during the buyer consultation so you know who pays what before you write an offer.",
  },
  {
    question: "Can I search luxury and mid-market homes with the same agent?",
    answer:
      "Yes. Dr. Jan Duffy handles MLS searches from entry-level inventory through $1M+ estates, using RealScout office listings and private showings under one Berkshire Hathaway HomeServices relationship.",
  },
];

const buyerPaths = [
  {
    href: "/buyers/first-time-buyers",
    title: "First-time buyers",
    body: "How do I get from pre-approval to keys without guessing on down payment, inspections, or timelines?",
  },
  {
    href: "/buyers/california-relocator",
    title: "California relocators",
    body: "What does California equity buy in Las Vegas — and how do Nevada taxes and HOAs actually work?",
  },
  {
    href: "/buyers/luxury-homes-las-vegas",
    title: "Luxury home buyers",
    body: "Where do $1M+ estates trade in Summerlin and Henderson, and how do private tours work?",
  },
  {
    href: "/relocation",
    title: "Full relocation",
    body: "Moving from California, Arizona, or elsewhere? Align commute, HOA rules, and closing logistics first.",
  },
];

const processSteps = [
  {
    title: "How do I start?",
    body: "Book a 30-minute buyer consultation. Share price range, commute needs, and whether California or Arizona logistics still matter.",
  },
  {
    title: "How do I shortlist homes?",
    body: "Use the live RealScout office listings above, then refine with Dr. Jan’s read on days on market, HOA docs, and resale comps.",
  },
  {
    title: "How do I tour and offer?",
    body: "Schedule a home showing or in-person appointment. She writes the offer, negotiates repairs, and stays through escrow.",
  },
];

export default function BuyersPage() {
  const faqSchema = generateFAQSchema(buyerFaqs);
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Find a Home in Las Vegas with Dr. Jan Duffy",
    url: `${siteUrl}/buyers`,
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
          h1="How do you find the right home in Las Vegas?"
          subhead="Straight answers for buyers searching Las Vegas, Nevada, California, and Arizona — with one Berkshire Hathaway HomeServices agent who stays on the deal."

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Browse luxury homes", href: "/luxury-homes" }}
        />

        <RealScoutOfficeWidget
          title="Homes for sale — search with Dr. Jan Duffy"
          subtitle="Live MLS inventory through Berkshire Hathaway HomeServices. Filter by price, shortlist, then book a showing."
          priceMin="350000"
          priceMax="5000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why hire Dr. Jan Duffy as your buyer’s agent?
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Finding a home is a series of sharp questions: budget, HOA
                rules, commute, and which Berkshire Hathaway HomeServices agent
                will actually walk the contract with you. Licensed since{" "}
                {agentStats.servingSince} with {agentStats.yearsInLasVegas}{" "}
                years in Las Vegas and {agentStats.volumeClosed} in career sales
                volume.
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
                src={pageImagePublicPath("/buyers", "section-1")}
                alt={getPageImage("/buyers", "section-2").alt}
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
              What does the home-buying process look like?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Three moves — consultation, shortlist, showing — keep weekends
              from disappearing into the wrong open houses.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {processSteps.map((step) => (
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

        <section className="py-16 md:py-20 bg-white border-t border-stone-200">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-3">
              Which buyer path matches your question?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Same agent, different starting questions — first purchase,
              California equity, luxury inventory, or a full move.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {buyerPaths.map((path) => (
                <Link
                  key={path.href}
                  href={path.href}
                  className="block border border-stone-200 p-6 no-underline hover:border-slate-400 transition-colors"
                >
                  <h3 className="font-display text-xl text-slate-900 mb-2">
                    {path.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {path.body}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24 text-white overflow-hidden">
          <Image
            src={pageImagePublicPath("/buyers", "section-3")}
            alt={getPageImage("/buyers", "hero").alt}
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
              Call{" "}
              <a
                href={agentInfo.phoneTel}
                className="text-amber-100 underline-offset-2 hover:underline"
              >
                {agentInfo.phone}
              </a>{" "}
              or book a buyer consultation below — then search live listings and
              schedule a showing.
            </p>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Questions buyers ask before hiring a Berkshire Hathaway HomeServices agent"
          intro="Extractable answers for people searching Las Vegas, Nevada, California, or Arizona — and deciding whether Dr. Jan Duffy is the right guide."
          items={buyerFaqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation for strategy, home showing for tours, in-person appointment for offer planning."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
