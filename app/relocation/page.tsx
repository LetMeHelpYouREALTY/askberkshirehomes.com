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
  serviceMarkets,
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
    "Relocating to Las Vegas | Dr. Jan Duffy · Berkshire Hathaway HomeServices",
  description:
    "How do you relocate to Las Vegas from California, Arizona, or elsewhere? Home-finding Q&A with Dr. Jan Duffy, Berkshire Hathaway HomeServices. Call (702) 842-1192.",
  alternates: { canonical: `${siteUrl}/relocation` },
  openGraph: {
    title: "Las Vegas Relocation Home Search | Dr. Jan Duffy · BHHS",
    description:
      "Question-led relocation guidance for buyers moving into Las Vegas, Nevada — with BHHS coordination for California and Arizona.",
    url: `${siteUrl}/relocation`,
  },
};

const faqs = [
  {
    question: "How do I relocate to Las Vegas with Dr. Jan Duffy?",
    answer:
      "Book a buyer consultation (often remote), share commute, budget, and timeline, then shortlist live MLS homes. Schedule a concentrated showing trip or office appointment, and she coordinates offer through closing under Berkshire Hathaway HomeServices.",
  },
  {
    question:
      "Can Dr. Jan Duffy help if I am moving from California or Arizona?",
    answer:
      "Yes. She regularly guides California and Arizona buyers into Southern Nevada and uses BHHS referrals when you still need listing support in your current state.",
  },
  {
    question:
      "Why hire a Berkshire Hathaway HomeServices agent for relocation?",
    answer:
      "Relocation needs two sides of the story: selling where you are and buying where you are going. BHHS networking plus Dr. Jan’s Las Vegas execution keeps both calendars from colliding.",
  },
  {
    question: "What makes Dr. Jan Duffy different for relocating buyers?",
    answer:
      "She answers logistics questions before the tour day — HOA docs, insurance, commute times, and resale liquidity — so your first trip is productive. Licensed since 2008 with 35 years in Las Vegas.",
  },
  {
    question: "How soon can I tour after we talk?",
    answer:
      "Once financing readiness and criteria are clear, same-week or next-trip showings are common. Use RealScout office listings to pre-filter so tour days stay focused.",
  },
];

const areas = [
  {
    name: "Summerlin",
    body: "Master-planned living near Red Rock — ask about village HOAs, commute to the employment corridor, and recent closed prices.",
  },
  {
    name: "Henderson",
    body: "Green Valley, Inspirada, and hillside options — compare square footage, HOA dues, and access to the airport and I-215.",
  },
  {
    name: "Southern Highlands & Skye Canyon",
    body: "Golf-oriented and newer construction pockets — match floor plans and village rules to how you actually live day to day.",
  },
];

const moveSteps = [
  {
    title: "How do I align sell and buy dates?",
    body: "Dr. Jan maps bridge vs. contingent strategies and BHHS listing referrals so you are not double-paying longer than planned.",
  },
  {
    title: "How do I pick the right area remotely?",
    body: "Commute times, HOA rules, and square footage first — then virtual shortlists and a tight in-person showing day.",
  },
  {
    title: "How do I close from out of state?",
    body: "Digital disclosures, local inspectors she trusts, and a closing plan that works with your travel calendar.",
  },
];

export default function RelocationPage() {
  const faqSchema = generateFAQSchema(faqs);
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Relocating to Las Vegas — Dr. Jan Duffy",
    url: `${siteUrl}/relocation`,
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
          h1="How do you relocate to Las Vegas without wasting trips?"
          subhead="Home-finding answers for movers from California, Arizona, and beyond — with one Berkshire Hathaway HomeServices agent who owns the Nevada purchase."

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{
            label: "California relocator path",
            href: "/buyers/california-relocator",
          }}
        />

        <RealScoutOfficeWidget
          title="Homes relocators are shortlisting now"
          subtitle="Live MLS inventory through Berkshire Hathaway HomeServices. Filter remotely, then book a showing day."
          priceMin="400000"
          priceMax="5000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why relocating buyers hire Dr. Jan Duffy
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Moves fail on calendars, not curb appeal. Dr. Jan Duffy
                sequences consultation, shortlist, showings, and closing so
                California and Arizona clients land once — correctly. Call{" "}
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
                src={pageImagePublicPath("/relocation", "section-1")}
                alt={getPageImage("/relocation", "section-2").alt}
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
              How do I run a relocation home search?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Three logistics questions every out-of-state buyer should settle
              with a Berkshire Hathaway HomeServices agent before booking
              flights.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {moveSteps.map((step) => (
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
              Where do relocators typically look first?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Match commute, HOA rules, and square footage — then tour. No
              lifestyle slogans required.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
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
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {serviceMarkets.map((market) => (
                <article
                  key={market.slug}
                  className="border border-stone-200 p-5"
                >
                  <h3 className="font-semibold text-slate-900 mb-1">
                    {market.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {market.focus}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 text-white overflow-hidden">
          <Image
            src={pageImagePublicPath("/relocation", "section-3")}
            alt={getPageImage("/relocation", "hero").alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/75" aria-hidden />
          <div className="relative z-10 container mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-display text-3xl md:text-4xl mb-4">
              One trip. Better questions. Berkshire Hathaway HomeServices.
            </h2>
            <p className="text-stone-200 mb-6 leading-relaxed">
              {agentStats.yearsInLasVegas} years in Las Vegas · Licensed since{" "}
              {agentStats.servingSince} · {agentStats.volumeClosed} career
              volume
            </p>
            <Link
              href="/buyers/california-relocator"
              className="inline-flex bg-amber-100 text-slate-900 px-6 py-3 text-sm font-semibold no-underline hover:bg-white"
            >
              California-specific path
            </Link>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Relocation questions buyers ask before hiring Dr. Jan"
          intro="Direct answers for people moving into Las Vegas from California, Arizona, or elsewhere."
          items={faqs}
        />

        <CalendlyTrio
          heading="Schedule the relocation conversation"
          subheading="Remote buyer consultation first — then a home showing day or in-person office appointment when you arrive."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
