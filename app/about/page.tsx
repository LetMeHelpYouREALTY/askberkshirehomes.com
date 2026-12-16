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
import {
  agentInfo,
  agentStats,
  officeInfo,
  uniquenessPoints,
  serviceMarkets,
} from "@/lib/site-config";
import {
  getPageImage,
  pageImagePublicPath,
} from "@/lib/route-page-images";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Dr. Jan Duffy | Berkshire Hathaway HomeServices Home Finding",
  description:
    "Meet Dr. Jan Duffy, Berkshire Hathaway HomeServices REALTOR® helping buyers find homes in Las Vegas, Nevada, California, and Arizona. Call (702) 842-1192.",
  keywords: [
    "Dr. Jan Duffy",
    "Berkshire Hathaway HomeServices Las Vegas",
    "Las Vegas realtor",
    "home finding agent Nevada",
    "California relocation realtor",
  ],
});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Dr. Jan Duffy",
  jobTitle: "REALTOR®",
  description:
    "Berkshire Hathaway HomeServices Nevada Properties agent helping buyers find homes in Las Vegas, Nevada, California, and Arizona.",
  telephone: "+17028421192",
  email: agentInfo.email,
  url: `${getSiteUrl()}/about`,
  worksFor: {
    "@type": "Organization",
    name: agentInfo.brokerage,
    address: {
      "@type": "PostalAddress",
      streetAddress: officeInfo.address.street,
      addressLocality: officeInfo.address.city,
      addressRegion: officeInfo.address.state,
      postalCode: officeInfo.address.zip,
    },
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Real Estate License",
    credentialNumber: agentInfo.license,
  },
  knowsAbout: [
    "Las Vegas luxury homes",
    "Nevada home search",
    "California relocation",
    "Arizona cross-border buyers",
    "Berkshire Hathaway HomeServices representation",
  ],
};

const aboutFaqs = [
  {
    question: "Who is Dr. Jan Duffy?",
    answer:
      "Dr. Jan Duffy is a Berkshire Hathaway HomeServices Nevada Properties REALTOR® (license S.0197614.LLC). Licensed since 2008 with 35 years in Las Vegas and $127M+ in Dr. Duffy Group career sales, she focuses on answering home-finding questions before the tour calendar fills up.",
  },
  {
    question:
      "What makes working with Dr. Jan different from a generic listing portal?",
    answer:
      "Portals show inventory. Dr. Jan Duffy clarifies budget, HOA rules, commute constraints, and offer strategy — then uses RealScout office listings and private showings so you tour homes that already fit.",
  },
  {
    question: "Does Dr. Jan Duffy only work in Las Vegas?",
    answer:
      "Las Vegas and Southern Nevada are the primary execution markets. Berkshire Hathaway HomeServices referrals support California and Arizona buyers who are relocating, comparing markets, or still selling a home out of state.",
  },
  {
    question: "How do I start with Dr. Jan Duffy?",
    answer:
      "Book a 30-minute buyer consultation, call (702) 842-1192, or schedule an in-person appointment at the Berkshire Hathaway HomeServices office on W Lake Mead Blvd.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Dr. Jan Duffy · Berkshire Hathaway HomeServices"
          h1="Who guides your home search when the questions get specific?"
          subhead="Dr. Jan Duffy answers luxury home-finding questions for Las Vegas, Nevada, California, and Arizona buyers — with Berkshire Hathaway HomeServices reach and one agent who stays on your file."

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{
            label: "Why BHHS matters",
            href: "/why-berkshire-hathaway",
          }}
        />

        <RealScoutOfficeWidget
          title="Browse live office listings while you learn who Dr. Jan is"
          subtitle="MLS inventory through Berkshire Hathaway HomeServices Nevada Properties — filter, shortlist, then book a showing."
          priceMin="400000"
          priceMax="8000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why buyers ask for Dr. Jan Duffy by name
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Finding a home is not a brochure exercise. It is commute math,
                HOA documents, inspection risk, and whether your Berkshire
                Hathaway HomeServices agent will still pick up the phone after
                the first call. Dr. Jan Duffy keeps strategy, showings, and
                offer review personal.
              </p>
              <ul className="space-y-5">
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
                src={pageImagePublicPath("/about", "section-1")}
                alt={getPageImage("/about", "section-2").alt}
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
              Which markets does this practice answer questions for?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl">
              One agent, four geographies of intent — local Las Vegas execution
              plus Berkshire Hathaway HomeServices coordination when your search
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
            src={pageImagePublicPath("/about", "section-3")}
            alt={getPageImage("/about", "hero").alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/75" aria-hidden />
          <div className="relative z-10 container mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              Credentials that show up in the deal, not just the bio
            </h2>
            <p className="text-stone-200 mb-8 leading-relaxed">
              Licensed since {agentStats.servingSince} ·{" "}
              {agentStats.yearsInLasVegas} years in Las Vegas ·{" "}
              {agentStats.volumeClosed} career sales volume · License{" "}
              {agentInfo.license}. Call{" "}
              <a
                href={agentInfo.phoneTel}
                className="text-amber-100 underline-offset-2 hover:underline"
              >
                {agentInfo.phone}
              </a>
              .
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex bg-amber-100 text-slate-900 px-6 py-3 text-sm font-semibold no-underline hover:bg-white"
              >
                Contact Dr. Jan
              </Link>
              <Link
                href="/services"
                className="inline-flex border border-white/40 px-6 py-3 text-sm font-semibold no-underline hover:bg-white/10"
              >
                View services
              </Link>
            </div>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Questions people ask before hiring Dr. Jan Duffy"
          intro="Direct answers for buyers comparing agents, brokerages, and markets across Nevada, California, and Arizona."
          items={aboutFaqs}
        />

        <section className="py-16 bg-white border-t border-stone-200">
          <div className="container mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
            <div className="relative aspect-[16/11] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/about", "section-1")}
                alt={getPageImage("/about", "section-2").alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                Where do you meet and how do you stay in touch?
              </h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                In-person consultations run at {officeInfo.address.full}. Phone
                and text reach Dr. Jan at {agentInfo.phone}. Email:{" "}
                {agentInfo.email}.
              </p>
              <h3 className="font-semibold text-slate-900 mb-2">
                Office hours
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Mon–Fri 9:00 AM–6:00 PM · Sat 10:00 AM–4:00 PM · Sun by
                appointment. Outside those windows, book Calendly below or leave
                a message.
              </p>
            </div>
          </div>
        </section>

        <CalendlyTrio
          heading="Three ways to work with Dr. Jan Duffy"
          subheading="Buyer consultation for strategy, home showing for tours, in-person appointment for deep planning."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
