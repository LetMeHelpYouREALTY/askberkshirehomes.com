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
  title: "Find a 55+ Home in Las Vegas | Sun City, Del Webb, Trilogy",
  description:
    "Which Las Vegas 55+ community fits your next home? Dr. Jan Duffy compares Sun City, Del Webb, Heritage, Solera, and Trilogy with Berkshire Hathaway HomeServices guidance. Call (702) 842-1192.",
  keywords: [
    "55+ communities Las Vegas",
    "Sun City Summerlin",
    "active adult homes Las Vegas",
    "Del Webb Lake Las Vegas",
    "Dr. Jan Duffy",
  ],
};

const communities = [
  {
    name: "Sun City Summerlin",
    slug: "sun-city-summerlin",
    price: "$320K–$850K",
    note: "Largest NV 55+; golf + 4 rec centers",
  },
  {
    name: "Sun City Anthem",
    slug: "sun-city-anthem",
    price: "$350K–$1.2M",
    note: "Henderson scale; large clubhouse",
  },
  {
    name: "Sun City Aliante",
    slug: "sun-city-aliante",
    price: "$280K–$550K",
    note: "North Las Vegas value + golf",
  },
  {
    name: "Del Webb Lake Las Vegas",
    slug: "del-webb-lake-las-vegas",
    price: "$400K–$900K",
    note: "Resort amenities near the lake",
  },
  {
    name: "Heritage at Stonebridge",
    slug: "heritage-stonebridge",
    price: "$400K–$750K",
    note: "Smaller Summerlin 55+ footprint",
  },
  {
    name: "Solera at Anthem",
    slug: "solera-anthem",
    price: "$380K–$650K",
    note: "Guard-gated Henderson option",
  },
  {
    name: "Trilogy at Summerlin",
    slug: "trilogy-summerlin",
    price: "$500K–$1.1M",
    note: "Resort-style luxury active adult",
  },
];

const faqs = [
  {
    question: "What are the age requirements for Las Vegas 55+ communities?",
    answer:
      "Under HOPA, at least 80% of occupied units typically need one resident age 55 or older. Some communities are stricter. Dr. Jan Duffy verifies each community’s rules before you offer.",
  },
  {
    question: "What do HOA fees usually cover?",
    answer:
      "Clubhouse access, pools, fitness, landscaping, and activities are common. Fees often range roughly $150–$500/month depending on amenity load; golf may be separate.",
  },
  {
    question:
      "Why do California and Arizona buyers choose Nevada 55+ communities?",
    answer:
      "Many compare Nevada’s tax structure and lower price-per-square-foot against coastal or Phoenix-area options. Dr. Jan Duffy models payment and HOA impact in the first consultation.",
  },
  {
    question: "Why hire Dr. Jan Duffy for a 55+ search?",
    answer:
      "Age verification, HOA documents, and amenity tradeoffs are easy to miss. Berkshire Hathaway HomeServices process plus her personal guidance keeps the search efficient.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaScript schema={generateFAQSchema(faqs)} />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Ask Berkshire Homes · Dr. Jan Duffy"
          h1="Which 55+ community is the right place to find your next home?"
          subhead="Sun City, Del Webb, Heritage, Solera, Trilogy — Dr. Jan Duffy compares amenities, HOA dues, and inventory before you tour."
          imageKey="services"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Browse listings", href: "/listings" }}
        />

        <RealScoutOfficeWidget
          title="55+ friendly price band — live MLS"
          subtitle="Filter homes with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office listings, then open a community guide below."
          priceMin="250000"
          priceMax="1500000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-3">
              Active-adult communities we help buyers compare
            </h2>
            <p className="text-slate-600 mb-10 max-w-3xl leading-relaxed">
              Each guide answers lifestyle and document questions, then connects
              you to live inventory and Calendly booking with Dr. Jan Duffy.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {communities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/55-plus-communities/${c.slug}`}
                  className="border border-stone-200 p-6 hover:border-slate-400 transition-colors no-underline"
                >
                  <div className="flex justify-between gap-4 mb-2">
                    <h3 className="font-display text-xl text-slate-900">
                      {c.name}
                    </h3>
                    <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">
                      {c.price}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{c.note}</p>
                </Link>
              ))}
            </div>
            <p className="mt-10 text-sm text-slate-500">
              Call{" "}
              <a
                href={agentInfo.phoneTel}
                className="font-medium text-slate-900 underline-offset-2 hover:underline"
              >
                {agentInfo.phone}
              </a>{" "}
              to shortlist two communities before a tour day.
            </p>
          </div>
        </section>

        <section className="py-16 bg-stone-100">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl text-slate-900 mb-4">
              Why hire Dr. Jan Duffy for 55+ home finding
            </h2>
            <p className="text-slate-600 max-w-3xl leading-relaxed">
              You are not only buying square footage — you are buying amenity
              access and occupancy rules. Berkshire Hathaway HomeServices gives
              you MLS discipline; Dr. Jan Duffy gives you a single agent who
              will walk HOA docs, age verification, and California or Arizona
              move timing with you.
            </p>
          </div>
        </section>

        <HomeFindingQuestions
          heading="55+ questions buyers ask before hiring an agent"
          intro="Direct answers for active-adult shoppers in Las Vegas and Henderson."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Buyer consultation for community fit, home showing for tours, in-person appointment for document review."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
