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
import { agentInfo, agentStats } from "@/lib/site-config";
import {
  getPageImage,
  pageImagePublicPath,
} from "@/lib/route-page-images";

export const metadata: Metadata = pageMetadata({
  path: "/sellers",
  title: "Sell Your Home with Dr. Jan Duffy | Berkshire Hathaway HomeServices",
  description:
    "Sell your Las Vegas or Henderson home with Dr. Jan Duffy — pricing strategy, Berkshire Hathaway HomeServices marketing, and listing consultation. Call (702) 842-1192.",
  keywords: [
    "sell home Las Vegas",
    "Las Vegas listing agent",
    "Berkshire Hathaway HomeServices seller",
    "Henderson home selling",
    "home valuation Las Vegas",
  ],
});

const sellerSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Home Selling Services Las Vegas",
  provider: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy",
    telephone: "+17028421192",
    worksFor: { "@type": "Organization", name: agentInfo.brokerage },
  },
  areaServed: "Las Vegas, Henderson, Summerlin, Clark County NV",
  serviceType: "Seller Representation",
};

const sellerFaqs = [
  {
    question: "How does Dr. Jan Duffy price a listing?",
    answer:
      "With a CMA grounded in recent closed comps, active competition, and your home’s condition — not a portal estimate. Overpricing costs more in stale days than a sharp launch.",
  },
  {
    question: "What marketing do Berkshire Hathaway HomeServices sellers get?",
    answer:
      "Professional photography, MLS syndication, brand exposure, digital outreach, and referral visibility for California and Arizona relocators scanning Nevada inventory.",
  },
  {
    question: "Can I sell and buy my next home with the same agent?",
    answer:
      "Yes. Dr. Jan Duffy coordinates listing timing with your next purchase so contingencies, bridge financing questions, and closing dates stay aligned.",
  },
  {
    question: "How do I start a listing conversation?",
    answer:
      "Request a free home valuation, book an in-person appointment, or call (702) 842-1192. Bring recent upgrades, HOA docs, and your preferred timeline.",
  },
];

const processSteps = [
  {
    title: "1. Valuation & prep questions",
    body: "CMA, repair priorities, and what buyers in your price band actually pay for — square footage, lot, and finishes — not vague “curb appeal” talk.",
  },
  {
    title: "2. Launch with BHHS marketing",
    body: "Photos, MLS, and Berkshire Hathaway HomeServices exposure timed to your window, with showing feedback logged after each tour.",
  },
  {
    title: "3. Negotiate & close",
    body: "Offer review, inspection responses, and closing coordination aimed at net proceeds and certainty — with Dr. Jan Duffy on the calls.",
  },
];

export default function SellersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sellerSchema) }}
      />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Dr. Jan Duffy · Berkshire Hathaway HomeServices"
          h1="What should you ask before you list your Las Vegas home?"
          subhead="Pricing, prep, and Berkshire Hathaway HomeServices marketing with Dr. Jan Duffy — so your listing answers buyer questions before they walk through the door."

          primaryCta={{
            label: "Book Listing Consultation",
            calendly: "appointment",
          }}
          secondaryCta={{
            label: "Free home valuation",
            href: "/home-valuation",
          }}
        />

        <RealScoutOfficeWidget
          title="See what buyers are browsing right now"
          subtitle="Live office listings set the competitive context for your price — then schedule a listing consultation."
          priceMin="400000"
          priceMax="5000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why sellers hire Dr. Jan Duffy
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Licensed since {agentStats.servingSince} with{" "}
                {agentStats.yearsInLasVegas} years in Las Vegas and{" "}
                {agentStats.volumeClosed} career sales volume. You get one agent
                who prices from comps, markets through Berkshire Hathaway
                HomeServices, and stays through inspection negotiations.
              </p>
              <ul className="space-y-5">
                <li>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Comp-based pricing, not guesswork
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Launch sharp enough to create traffic without leaving money
                    on the table.
                  </p>
                </li>
                <li>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    BHHS reach for relocating buyers
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    California and Arizona movers regularly scan Las Vegas
                    inventory — brand and referral paths help them find your
                    address.
                  </p>
                </li>
                <li>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Sell-and-buy coordination
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    If you are moving up, downsizing, or relocating, listing and
                    purchase timelines stay on one calendar.
                  </p>
                </li>
              </ul>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/sellers", "section-1")}
                alt={getPageImage("/sellers", "section-2").alt}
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
              What does the selling process look like?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl">
              Three stages. Clear questions at each step. Call {agentInfo.phone}{" "}
              when you are ready to price.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {processSteps.map((step) => (
                <article
                  key={step.title}
                  className="bg-white border border-stone-200 p-6"
                >
                  <h3 className="font-display text-xl text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.body}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/home-valuation"
                className="inline-flex bg-slate-900 text-white px-5 py-3 text-sm font-semibold no-underline hover:bg-slate-800"
              >
                Get a free valuation
              </Link>
              <Link
                href="/sellers/downsizing"
                className="inline-flex border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 no-underline hover:bg-white"
              >
                Downsizing path
              </Link>
              <Link
                href="/sellers/move-up"
                className="inline-flex border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 no-underline hover:bg-white"
              >
                Move-up path
              </Link>
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24 text-white overflow-hidden">
          <Image
            src={pageImagePublicPath("/sellers", "section-3")}
            alt={getPageImage("/sellers", "hero").alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/75" aria-hidden />
          <div className="relative z-10 container mx-auto max-w-4xl px-4 text-center">
            <h2 className="font-display text-3xl md:text-5xl mb-4">
              List with answers ready for the first showing
            </h2>
            <p className="text-stone-200 mb-8 leading-relaxed">
              Book a listing consultation or valuation conversation with Dr. Jan
              Duffy at Berkshire Hathaway HomeServices Nevada Properties.
            </p>
            <a
              href={agentInfo.phoneTel}
              className="inline-flex bg-amber-100 text-slate-900 px-6 py-3 text-sm font-semibold no-underline hover:bg-white"
            >
              Call {agentInfo.phone}
            </a>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Seller questions before you sign a listing agreement"
          intro="Straight answers on pricing, marketing, and how Berkshire Hathaway HomeServices supports the sale."
          items={sellerFaqs}
        />

        <CalendlyTrio
          heading="Book a listing consultation with Dr. Jan"
          subheading="Prefer a deep dive? Use the in-person appointment. Need strategy first? Buyer consultation still works for sell-and-buy planning. Showing slots cover buyer tours of your competition."
          primary="appointment"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
