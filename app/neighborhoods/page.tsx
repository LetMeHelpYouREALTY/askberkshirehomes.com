import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import RealScoutOfficeWidget from "@/components/realscout/RealScoutOfficeWidget";
import HomeFindingQuestions from "@/components/sections/HomeFindingQuestions";
import CalendlyTrio from "@/components/calendly/CalendlyTrio";
import NapStrip from "@/components/sections/NapStrip";
import SchemaScript from "@/components/SchemaScript";
import { generateFAQSchema } from "@/lib/schema";
import { agentInfo } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Where Should You Buy in Las Vegas? | Neighborhoods Guide",
  description:
    "Which Las Vegas or Henderson neighborhood fits your home search? Dr. Jan Duffy answers Summerlin, The Ridges, Green Valley, and more with Berkshire Hathaway HomeServices guidance. Call (702) 842-1192.",
  keywords: [
    "Las Vegas neighborhoods",
    "Henderson communities",
    "Summerlin homes",
    "where to buy Las Vegas",
    "Dr. Jan Duffy realtor",
  ],
};

const neighborhoods = [
  {
    name: "Summerlin",
    slug: "summerlin",
    medianPrice: "$625,000",
    blurb:
      "Master-planned villages, Red Rock views, Downtown Summerlin retail.",
  },
  {
    name: "Henderson",
    slug: "henderson",
    medianPrice: "$485,000",
    blurb:
      "City services, Anthem to Lake Las Vegas, strong relocator interest.",
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    medianPrice: "$520,000",
    blurb: "Mature landscaping, The District, golf and trail access.",
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    medianPrice: "$2,500,000",
    blurb: "Guard-gated Summerlin estates with view premiums.",
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    medianPrice: "$750,000",
    blurb: "Southwest golf community with mountain views.",
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    medianPrice: "$385,000",
    blurb: "New construction and entry-to-mid price inventory.",
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    medianPrice: "$550,000",
    blurb: "Newer northwest master plan with park amenities.",
  },
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    medianPrice: "$495,000",
    blurb: "Northwest parks and medical corridor access.",
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    medianPrice: "$525,000",
    blurb: "Henderson resort-style pools and newer floor plans.",
  },
  {
    name: "Mountains Edge",
    slug: "mountains-edge",
    medianPrice: "$475,000",
    blurb: "Southwest mountain-view lots and parks.",
  },
];

const faqs = [
  {
    question: "How do I choose a Las Vegas neighborhood?",
    answer:
      "Start with commute, HOA fee range, square footage, and whether you want golf, trails, or guard-gate logistics. Dr. Jan Duffy shortlists two to three areas before you tour so weekends are not wasted on mismatched homes.",
  },
  {
    question: "Which areas do California and Arizona buyers compare first?",
    answer:
      "Most CA and AZ relocators compare Summerlin, Henderson (Green Valley/Anthem/Inspirada), and Southern Highlands. Dr. Jan Duffy maps payment and HOA impact against the housing stock you are leaving behind.",
  },
  {
    question:
      "Why hire a Berkshire Hathaway HomeServices agent for neighborhood advice?",
    answer:
      "You get MLS access plus a national referral network. With Dr. Jan Duffy, neighborhood strategy, showings, and offers stay with one agent — not handed off after the intro call.",
  },
  {
    question: "How do I start touring with Dr. Jan Duffy?",
    answer:
      "Book a buyer consultation, filter live office listings on this site, then schedule a home showing or an in-person appointment at her Las Vegas office.",
  },
];

export default function NeighborhoodsPage() {
  return (
    <>
      <SchemaScript schema={generateFAQSchema(faqs)} />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Ask Berkshire Homes · Dr. Jan Duffy"
          h1="Where should you find a home in Las Vegas?"
          subhead="Neighborhood fit before the showing marathon — Dr. Jan Duffy answers Summerlin, Henderson, The Ridges, and more with Berkshire Hathaway HomeServices representation across NV, CA, and AZ moves."
          imageKey="services"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Browse listings", href: "/listings" }}
        />

        <RealScoutOfficeWidget
          title="Homes for sale across the valley"
          subtitle="Live MLS inventory through Dr. Jan Duffy’s Berkshire Hathaway HomeServices office. Filter by price, then open a neighborhood guide below."
          priceMin="350000"
          priceMax="8000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-3">
              Neighborhood guides for serious buyers
            </h2>
            <p className="text-slate-600 mb-10 max-w-3xl leading-relaxed">
              Each guide answers price, amenities, and tour logistics — then
              connects you to live listings and Calendly booking with Dr. Jan
              Duffy.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {neighborhoods.map((n) => (
                <Link
                  key={n.slug}
                  href={`/neighborhoods/${n.slug}`}
                  className="border border-stone-200 p-6 hover:border-slate-400 transition-colors no-underline"
                >
                  <div className="flex justify-between gap-4 mb-2">
                    <h3 className="font-display text-xl text-slate-900">
                      {n.name}
                    </h3>
                    <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">
                      {n.medianPrice}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {n.blurb}
                  </p>
                </Link>
              ))}
            </div>
            <p className="mt-10 text-sm text-slate-500">
              Prefer to talk it through? Call{" "}
              <a
                href={agentInfo.phoneTel}
                className="font-medium text-slate-900 underline-offset-2 hover:underline"
              >
                {agentInfo.phone}
              </a>
              .
            </p>
          </div>
        </section>

        <section className="py-16 bg-stone-100">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl text-slate-900 mb-4">
              Why hire Dr. Jan Duffy for neighborhood matching
            </h2>
            <p className="text-slate-600 max-w-3xl leading-relaxed mb-6">
              Finding a home is a series of sharp questions — price band, HOA
              rules, commute, and which Berkshire Hathaway HomeServices agent
              will walk the deal. Dr. Jan Duffy keeps that process personal for
              Las Vegas buyers and for California or Arizona relocators who need
              Nevada execution without losing continuity.
            </p>
            <Link
              href="/why-berkshire-hathaway"
              className="inline-flex text-sm font-semibold text-slate-900 underline underline-offset-4"
            >
              Why BHHS matters
            </Link>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Questions buyers ask before picking a neighborhood"
          intro="Straight answers for people searching Las Vegas and Henderson — and deciding whether Dr. Jan Duffy is the right guide."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation for area strategy, home showing for tours, in-person appointment for deep planning."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
