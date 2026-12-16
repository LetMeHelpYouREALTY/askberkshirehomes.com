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
import { agentInfo, serviceMarkets } from "@/lib/site-config";
import {
  getPageImage,
  pageImagePublicPath,
} from "@/lib/route-page-images";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title:
    "Home Finding Services | Dr. Jan Duffy · Berkshire Hathaway HomeServices",
  description:
    "Luxury home-finding services with Dr. Jan Duffy — buying, selling, valuation, relocation, and 55+ communities across Las Vegas, Nevada, California, and Arizona. Call (702) 842-1192.",
  keywords: [
    "Las Vegas real estate services",
    "Berkshire Hathaway HomeServices services",
    "home buying Las Vegas",
    "home selling Henderson",
    "California relocation realtor",
  ],
});

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  provider: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy",
    telephone: "+17028421192",
    worksFor: { "@type": "Organization", name: agentInfo.brokerage },
  },
  areaServed: ["Las Vegas", "Nevada", "California", "Arizona"],
  serviceType: "Real Estate Home Finding Services",
};

const serviceTracks = [
  {
    title: "Buyer representation",
    href: "/buyers",
    body: "MLS access, offer strategy, inspection coordination, and closing support — with questions answered before you burn weekends touring the wrong homes.",
  },
  {
    title: "Seller representation",
    href: "/sellers",
    body: "Pricing, preparation, Berkshire Hathaway HomeServices marketing, and negotiation aimed at net proceeds — not just days on market vanity metrics.",
  },
  {
    title: "Home valuation / CMA",
    href: "/home-valuation",
    body: "A free comparative market analysis grounded in current comps, not automated estimates that miss upgrades, views, and lot reality.",
  },
  {
    title: "Luxury inventory",
    href: "/luxury-homes",
    body: "Discretion, comps that match the street, and private showings for higher-end Las Vegas and Henderson addresses.",
  },
  {
    title: "California & Arizona relocation",
    href: "/relocation",
    body: "Cross-state logistics, Nevada housing math, and BHHS referrals when you still need listing support in CA or AZ.",
  },
  {
    title: "55+ community searches",
    href: "/55-plus-communities",
    body: "Age-qualified communities with clear HOA, amenity, and resale questions answered before you tour.",
  },
];

const servicesFaqs = [
  {
    question: "Which service should I start with if I am only browsing?",
    answer:
      "Start with a buyer consultation and the RealScout office listings on this site. Dr. Jan Duffy will tell you quickly whether your budget and must-haves point to buying now, waiting, or refining criteria.",
  },
  {
    question:
      "Can Dr. Jan Duffy both list my current home and find the next one?",
    answer:
      "Yes. Many clients sell and buy in the same window. Listing strategy and buyer search stay with one Berkshire Hathaway HomeServices agent so timelines stay aligned.",
  },
  {
    question: "Do services cover California and Arizona, or only Las Vegas?",
    answer:
      "Execution is centered on Las Vegas and Southern Nevada. California and Arizona clients get relocation guidance plus BHHS network coordination for out-of-state pieces of the move.",
  },
  {
    question: "How do I book the right meeting type?",
    answer:
      "Use buyer consultation for strategy, home showing for a specific address, or an in-person appointment for multi-property or relocation planning. Call (702) 842-1192 if you are unsure.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Dr. Jan Duffy · Berkshire Hathaway HomeServices"
          h1="Which home-finding service matches the question you have today?"
          subhead="Buying, selling, valuation, luxury search, and CA/AZ relocation — one Berkshire Hathaway HomeServices agent who answers before the tour calendar fills up."

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Contact", href: "/contact" }}
        />

        <RealScoutOfficeWidget
          title="Services start with live inventory"
          subtitle="Filter Berkshire Hathaway HomeServices office listings, then choose buying, selling, or valuation support."
          priceMin="350000"
          priceMax="8000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-3">
              What can Dr. Jan Duffy help you do?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl">
              Each track is question-led. Pick the path that matches your next
              decision — not a generic package of “full service.”
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceTracks.map((service) => (
                <article
                  key={service.href}
                  className="border border-stone-200 p-6 bg-stone-50"
                >
                  <h3 className="font-display text-xl text-slate-900 mb-2">
                    <Link
                      href={service.href}
                      className="no-underline hover:underline"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.body}
                  </p>
                  <Link
                    href={service.href}
                    className="text-sm font-semibold text-slate-900 no-underline hover:underline"
                  >
                    Explore {service.title.toLowerCase()} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-stone-100">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[16/11] overflow-hidden bg-stone-200 order-2 lg:order-1">
              <Image
                src={pageImagePublicPath("/services", "section-1")}
                alt={getPageImage("/services", "section-2").alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Where do these services apply geographically?
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Markets of intent stay clear so you know what is local execution
                versus network coordination.
              </p>
              <ul className="space-y-4">
                {serviceMarkets.map((market) => (
                  <li key={market.slug}>
                    <h3 className="font-semibold text-slate-900">
                      {market.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      {market.focus}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24 text-white overflow-hidden">
          <Image
            src={pageImagePublicPath("/services", "section-3")}
            alt={getPageImage("/services", "hero").alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/75" aria-hidden />
          <div className="relative z-10 container mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              One agent. Clear next step. Call {agentInfo.phone}.
            </h2>
            <p className="text-stone-200 mb-8 leading-relaxed">
              Not sure which service fits? Book a consultation and Dr. Jan Duffy
              will tell you in the first ten minutes.
            </p>
            <Link
              href="/contact"
              className="inline-flex bg-amber-100 text-slate-900 px-6 py-3 text-sm font-semibold no-underline hover:bg-white"
            >
              Contact Dr. Jan
            </Link>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Service questions buyers and sellers ask first"
          intro="Short answers so you pick the right Berkshire Hathaway HomeServices path with Dr. Jan Duffy."
          items={servicesFaqs}
        />

        <CalendlyTrio
          heading="Schedule the service conversation"
          subheading="Buyer consultation, home showing, or in-person appointment — use the meeting that matches your track."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
