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
import { pageMetadata } from "@/lib/page-metadata";
import { agentInfo, officeInfo } from "@/lib/site-config";
import {
  getPageImage,
  pageImagePublicPath,
} from "@/lib/route-page-images";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = pageMetadata({
  path: "/why-berkshire-hathaway",
  title: "Why Berkshire Hathaway HomeServices | Dr. Jan Duffy Home Finding",
  description:
    "Why Berkshire Hathaway HomeServices matters when you hire Dr. Jan Duffy to find a home in Las Vegas, Nevada, California, or Arizona. Call (702) 842-1192.",
  keywords: [
    "Berkshire Hathaway HomeServices",
    "why Berkshire Hathaway realtor",
    "Las Vegas BHHS agent",
    "Dr. Jan Duffy brokerage",
  ],
});

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Why Berkshire Hathaway HomeServices matters for home buyers",
  url: `${getSiteUrl()}/why-berkshire-hathaway`,
  description:
    "How Berkshire Hathaway HomeServices resources, ethics standards, and referrals support Dr. Jan Duffy’s clients across Las Vegas, Nevada, California, and Arizona.",
  about: {
    "@type": "RealEstateAgent",
    name: agentInfo.name,
    telephone: "+17028421192",
  },
};

const bhhsFaqs = [
  {
    question:
      "Why choose a Berkshire Hathaway HomeServices agent to find a home?",
    answer:
      "You get local MLS execution plus a national referral network. With Dr. Jan Duffy, that means Las Vegas negotiation experience and coordination when your search or sale still touches California or Arizona.",
  },
  {
    question: "Does the brokerage brand replace the agent?",
    answer:
      "No. Brand resources amplify marketing and referrals; Dr. Jan Duffy still runs your strategy calls, showings, and offer review. You hire the agent — Berkshire Hathaway HomeServices backs the infrastructure.",
  },
  {
    question: "How do BHHS ethics standards show up in a transaction?",
    answer:
      "Clear disclosure habits, documented communication, and compliance support when contracts get complex. That structure protects buyers and sellers when timelines, inspections, or appraisal gaps appear.",
  },
  {
    question:
      "Can Berkshire Hathaway HomeServices help if I am selling in California and buying in Nevada?",
    answer:
      "Yes. Dr. Jan Duffy executes the Nevada purchase while BHHS referrals can support your California listing side so both ends of the move stay coordinated.",
  },
];

const supportPillars = [
  {
    title: "National reach, local judgment",
    body: "Listings and buyers move across state lines. BHHS referrals keep introductions warm while Dr. Jan Duffy owns the Las Vegas street-level comps.",
  },
  {
    title: "Marketing that matches luxury inventory",
    body: "Professional presentation, MLS syndication, and brand recognition help qualified buyers find the right address faster — without skipping due diligence.",
  },
  {
    title: "Stability when deals get heavy",
    body: "Transaction coordination, compliance resources, and experienced peers matter when contingencies stack. You are not relying on a one-person shop alone.",
  },
];

export default function WhyBerkshireHathawayPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Berkshire Hathaway HomeServices · Dr. Jan Duffy"
          h1="Why does Berkshire Hathaway HomeServices matter when you are finding a home?"
          subhead="Brand reach and ethics infrastructure behind Dr. Jan Duffy — so Las Vegas, Nevada, California, and Arizona buyers get local execution plus network support."

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "About Dr. Jan", href: "/about" }}
        />

        <RealScoutOfficeWidget
          title="See BHHS office inventory live"
          subtitle="MLS homes marketed through Berkshire Hathaway HomeServices Nevada Properties — start shortlisting before your consultation."
          priceMin="500000"
          priceMax="8000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What does brokerage support actually change for a buyer?
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                A sign in the yard is not a strategy. Berkshire Hathaway
                HomeServices gives Dr. Jan Duffy marketing reach, referral
                paths, and compliance depth — while you still get one agent
                answering your questions about price, timing, and fit.
              </p>
              <ul className="space-y-6">
                {supportPillars.map((pillar) => (
                  <li key={pillar.title}>
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {pillar.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/why-berkshire-hathaway", "section-1")}
                alt={getPageImage("/why-berkshire-hathaway", "section-2").alt}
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
              How does BHHS uniqueness show up across markets?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl">
              Dr. Jan Duffy executes in Las Vegas and Southern Nevada. The
              Berkshire Hathaway HomeServices network extends the conversation
              when California or Arizona logistics are still in play.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <article className="bg-white border border-stone-200 p-6">
                <h3 className="font-display text-xl text-slate-900 mb-2">
                  Las Vegas / Nevada
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Local comps, HOA document review, and showing calendars
                  managed by Dr. Jan Duffy at {officeInfo.address.city}.
                </p>
              </article>
              <article className="bg-white border border-stone-200 p-6">
                <h3 className="font-display text-xl text-slate-900 mb-2">
                  California relocators
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Tax and timeline questions answered early, with BHHS referrals
                  available if you still need listing support in California.
                </p>
              </article>
              <article className="bg-white border border-stone-200 p-6">
                <h3 className="font-display text-xl text-slate-900 mb-2">
                  Arizona cross-border
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Compare markets without losing a single point of contact — Dr.
                  Jan coordinates Nevada purchases and BHHS peer introductions
                  as needed.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24 text-white overflow-hidden">
          <Image
            src={pageImagePublicPath("/why-berkshire-hathaway", "section-3")}
            alt={getPageImage("/why-berkshire-hathaway", "hero").alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/75" aria-hidden />
          <div className="relative z-10 container mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              Brand behind you. Dr. Jan Duffy in the room.
            </h2>
            <p className="text-stone-200 mb-8 leading-relaxed">
              Questions about how Berkshire Hathaway HomeServices supports your
              search? Call{" "}
              <a
                href={agentInfo.phoneTel}
                className="text-amber-100 underline-offset-2 hover:underline"
              >
                {agentInfo.phone}
              </a>{" "}
              or book below.
            </p>
            <Link
              href="/contact"
              className="inline-flex bg-amber-100 text-slate-900 px-6 py-3 text-sm font-semibold no-underline hover:bg-white"
            >
              Talk with Dr. Jan
            </Link>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Brokerage questions buyers ask before they hire"
          intro="Straight answers on Berkshire Hathaway HomeServices value — without jargon."
          items={bhhsFaqs}
        />

        <CalendlyTrio
          heading="Put BHHS representation on the calendar"
          subheading="Start with a buyer consultation, book a showing, or meet in person at the Nevada Properties office."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
