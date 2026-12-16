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
    "California to Las Vegas Home Search | Dr. Jan Duffy · Berkshire Hathaway HomeServices",
  description:
    "How do California buyers find a home in Las Vegas? Equity mapping, Nevada tax basics, and BHHS coordination with Dr. Jan Duffy. Call (702) 842-1192.",
  alternates: { canonical: `${siteUrl}/buyers/california-relocator` },
  openGraph: {
    title:
      "Relocating from California — Find a Las Vegas Home | Dr. Jan Duffy · BHHS",
    description:
      "Home-finding Q&A for California relocators comparing Las Vegas, Nevada, and Arizona options with Berkshire Hathaway HomeServices.",
    url: `${siteUrl}/buyers/california-relocator`,
  },
};

const faqs = [
  {
    question: "How do I map California home equity to a Las Vegas purchase?",
    answer:
      "Dr. Jan Duffy starts with your likely net proceeds, then shows what that budget buys in Summerlin, Henderson, and other Southern Nevada areas — including HOA dues and insurance — so you compare apples to apples before you list in California.",
  },
  {
    question:
      "Why hire a Berkshire Hathaway HomeServices agent for a California move?",
    answer:
      "BHHS gives you Nevada buyer representation and a referral path for selling in California. Dr. Jan Duffy runs the Las Vegas search while coordinating with a California listing agent in the same brand network when you need both sides covered.",
  },
  {
    question: "What makes Dr. Jan Duffy different for California relocators?",
    answer:
      "She answers tax, HOA, and timeline questions before the showing tour. Licensed since 2008 with 35 years in Las Vegas, she keeps California buyers from touring the wrong price band for two wasted weekends.",
  },
  {
    question: "Can I tour Las Vegas homes while still living in California?",
    answer:
      "Yes. After a remote buyer consultation, use RealScout office listings to shortlist, then book a concentrated showing day or an in-person office appointment when you fly in.",
  },
  {
    question:
      "Does Dr. Jan Duffy also help if Arizona is still on the shortlist?",
    answer:
      "She focuses execution in Las Vegas and Southern Nevada and uses Berkshire Hathaway HomeServices referrals when you need a second-market comparison in Arizona.",
  },
];

const equityPoints = [
  {
    title: "What does my California sale buy here?",
    body: "Same dollar often funds more square footage or a stronger location in Las Vegas — after HOA, insurance, and Nevada property tax are modeled.",
  },
  {
    title: "How do Nevada taxes change the math?",
    body: "Nevada has no state income tax. Dr. Jan points you to tax and legal professionals for residency timing; she focuses on the real estate side of the move.",
  },
  {
    title: "How do I sell there and buy here?",
    body: "BHHS network referrals plus a synced closing calendar so you are not bridging longer than you choose.",
  },
];

export default function CaliforniaRelocatorPage() {
  const faqSchema = generateFAQSchema(faqs);
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "California to Las Vegas Home Search — Dr. Jan Duffy",
    url: `${siteUrl}/buyers/california-relocator`,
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
          h1="How do California buyers find the right Las Vegas home?"
          subhead="Equity mapping, Nevada logistics, and a Berkshire Hathaway HomeServices agent who answers the hard questions before you book flights for tours."

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Full relocation guide", href: "/relocation" }}
        />

        <RealScoutOfficeWidget
          title="Las Vegas homes California buyers are comparing"
          subtitle="Live MLS inventory — filter to your equity range, then schedule showings around your travel dates."
          priceMin="500000"
          priceMax="4000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why California relocators hire Dr. Jan Duffy
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Cross-state moves fail when nobody owns the timeline. Dr. Jan
                Duffy keeps the Nevada purchase personal — consultation,
                shortlist, showings, offer — while Berkshire Hathaway
                HomeServices covers referral needs in California. Call{" "}
                <a
                  href={agentInfo.phoneTel}
                  className="font-medium text-slate-900 underline-offset-2 hover:underline"
                >
                  {agentInfo.phone}
                </a>
                .
              </p>
              <ul className="space-y-6">
                {uniquenessPoints.slice(0, 3).map((point) => (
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
                src={pageImagePublicPath("/buyers/california-relocator", "section-1")}
                alt={getPageImage("/buyers/california-relocator", "section-2").alt}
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
              What should I ask before I fly in for showings?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Three money-and-logistics questions that save a wasted trip from
              California.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {equityPoints.map((item) => (
                <article key={item.title}>
                  <h3 className="font-display text-xl text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24 text-white overflow-hidden">
          <Image
            src={pageImagePublicPath("/buyers/california-relocator", "section-3")}
            alt={getPageImage("/buyers/california-relocator", "hero").alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/75" aria-hidden />
          <div className="relative z-10 container mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-display text-3xl md:text-4xl mb-4">
              Las Vegas execution. California coordination. One BHHS agent lead.
            </h2>
            <p className="text-stone-200 mb-8 leading-relaxed">
              {agentStats.yearsInLasVegas} years in Las Vegas · Licensed since{" "}
              {agentStats.servingSince} · {agentStats.volumeClosed} career
              volume.{" "}
              <Link
                href="/relocation"
                className="text-amber-100 underline-offset-2 hover:underline"
              >
                See the full relocation path
              </Link>
              .
            </p>
          </div>
        </section>

        <HomeFindingQuestions
          heading="California relocator questions — answered for AEO"
          intro="Straight answers for buyers comparing California, Las Vegas, Nevada, and Arizona with Dr. Jan Duffy."
          items={faqs}
        />

        <CalendlyTrio
          heading="Plan the move with Dr. Jan"
          subheading="Remote buyer consultation first, then a home showing day when you are in town — or an office appointment for deep planning."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
