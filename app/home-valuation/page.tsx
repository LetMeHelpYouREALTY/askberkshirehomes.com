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
import CalendlyButton from "@/components/calendly/CalendlyButton";
import { pageMetadata } from "@/lib/page-metadata";
import { agentInfo, agentStats } from "@/lib/site-config";
import {
  getPageImage,
  pageImagePublicPath,
} from "@/lib/route-page-images";
import { CALENDLY_EVENTS } from "@/lib/calendly";
import { generateFAQSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  path: "/home-valuation",
  title: "Free Home Valuation Las Vegas | Dr. Jan Duffy CMA",
  description:
    "Get a free Las Vegas home valuation from Dr. Jan Duffy — comps-based CMA for Summerlin, Henderson, and Southern Nevada. Book a listing consultation. Call (702) 842-1192.",
  keywords: [
    "home valuation Las Vegas",
    "what is my home worth Las Vegas",
    "free CMA Las Vegas",
    "Summerlin home value",
    "Henderson home value",
  ],
});

const valuationFaqs = [
  {
    question:
      "How accurate are online home value estimates like Zillow’s Zestimate?",
    answer:
      "Automated estimates can miss upgrades, condition, views, and lot characteristics — often by 5–15% or more in varied Las Vegas product. A professional CMA from Dr. Jan Duffy uses current MLS comps.",
  },
  {
    question: "What factors affect my Las Vegas home’s value?",
    answer:
      "Location, square footage, lot size, bed/bath count, age, kitchen and bath updates, pool, views, HOA fees, solar or efficiency features, and current competing inventory. Condition and presentation still move offers.",
  },
  {
    question: "How long does a home valuation take?",
    answer:
      "Dr. Jan Duffy typically delivers a comprehensive market analysis within 24–48 hours of receiving your property details — including recent sales, active competition, and a recommended price range.",
  },
  {
    question: "Is a home valuation the same as an appraisal?",
    answer:
      "No. A CMA is an agent’s market opinion for listing strategy. An appraisal is a formal lender-required opinion by a licensed appraiser and usually costs several hundred dollars.",
  },
  {
    question: "What should I do after I get my valuation?",
    answer:
      "Book a listing consultation to decide prep, timing, and price. If you are also buying, use a buyer consultation so sell-and-buy dates stay aligned.",
  },
];

const faqSchema = generateFAQSchema(valuationFaqs);

export default function HomeValuationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Dr. Jan Duffy · Berkshire Hathaway HomeServices"
          h1="What is your Las Vegas home actually worth right now?"
          subhead="Free comps-based valuation from Dr. Jan Duffy — then a listing consultation if you are ready to price, prep, and launch with Berkshire Hathaway HomeServices."

          primaryCta={{
            label: "Book Listing Consultation",
            calendly: "appointment",
          }}
          secondaryCta={{
            label: "Call (702) 842-1192",
            href: agentInfo.phoneTel,
          }}
        />

        <RealScoutOfficeWidget
          title="Compare your home against live listings"
          subtitle="See active Berkshire Hathaway HomeServices office inventory in your price band while you wait for your CMA."
          priceMin="350000"
          priceMax="5000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Why ask Dr. Jan Duffy instead of a portal estimate?
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Portals average algorithms. Dr. Jan Duffy reads the street:
                recent closed sales, active competition, and the upgrades buyers
                pay for in your micro-market. Licensed since{" "}
                {agentStats.servingSince} · {agentStats.yearsInLasVegas} years
                in Las Vegas · {agentStats.volumeClosed} career volume.
              </p>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                What you receive
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 mb-8">
                <li>Recommended list-price range with supporting comps</li>
                <li>Notes on prep that change offers in your band</li>
                <li>Timing guidance if you are also buying the next home</li>
              </ul>
              <div className="flex flex-wrap gap-3">
                <CalendlyButton
                  url={CALENDLY_EVENTS.appointment.url}
                  text="Schedule listing consultation"
                  className="inline-flex bg-slate-900 text-white px-5 py-3 text-sm font-semibold no-underline hover:bg-slate-800"
                />
                <CalendlyButton
                  url={CALENDLY_EVENTS.buyerConsultation.url}
                  text="Sell-and-buy strategy call"
                  className="inline-flex border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 no-underline hover:bg-stone-50"
                />
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/home-valuation", "section-1")}
                alt={getPageImage("/home-valuation", "section-2").alt}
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
              How do you request a valuation?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl">
              Three paths — pick what matches your urgency. Call{" "}
              {agentInfo.phone} if you need a same-day conversation.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <article className="bg-white border border-stone-200 p-6">
                <h3 className="font-display text-xl text-slate-900 mb-2">
                  1. Call or text
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Share your address and a few upgrade notes. Dr. Jan will
                  confirm what she needs for the CMA.
                </p>
                <a
                  href={agentInfo.phoneTel}
                  className="text-sm font-semibold text-slate-900 no-underline hover:underline"
                >
                  {agentInfo.phone}
                </a>
              </article>
              <article className="bg-white border border-stone-200 p-6">
                <h3 className="font-display text-xl text-slate-900 mb-2">
                  2. Listing consultation
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Sit down for a 60-minute appointment to walk price, prep, and
                  launch timing.
                </p>
                <CalendlyButton
                  url={CALENDLY_EVENTS.appointment.url}
                  text="Book appointment"
                  className="text-sm font-semibold text-slate-900 no-underline hover:underline bg-transparent p-0"
                />
              </article>
              <article className="bg-white border border-stone-200 p-6">
                <h3 className="font-display text-xl text-slate-900 mb-2">
                  3. Sell-and-buy plan
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  If you need the next home too, start with a buyer consultation
                  so both sides share one timeline.
                </p>
                <Link
                  href="/sellers"
                  className="text-sm font-semibold text-slate-900 no-underline hover:underline"
                >
                  Seller services overview →
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-t border-stone-200">
          <div className="container mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
            <div className="relative aspect-[16/11] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/home-valuation", "section-3")}
                alt={getPageImage("/home-valuation", "hero").alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                Neighborhoods covered in valuation work
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Summerlin, Henderson, Green Valley, Southern Highlands,
                Centennial Hills, The Ridges, Skye Canyon, North Las Vegas, and
                surrounding Southern Nevada communities — with Berkshire
                Hathaway HomeServices context when California or Arizona buyers
                are part of your demand set.
              </p>
              <h3 className="font-semibold text-slate-900 mb-2">
                Fair pricing talk only
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Valuations focus on property attributes, comps, and market
                conditions — never protected-class proxies.
              </p>
            </div>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Home valuation questions sellers ask first"
          intro="Clear answers before you book a listing consultation with Dr. Jan Duffy."
          items={valuationFaqs}
        />

        <CalendlyTrio
          heading="Turn your valuation into a listing plan"
          subheading="Use an in-person appointment for listing strategy, a buyer consultation if you are also purchasing, or a showing when you want to tour competing homes."
          primary="appointment"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
