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
    "Luxury Homes for Sale Las Vegas | Dr. Jan Duffy · Berkshire Hathaway HomeServices",
  description:
    "Find luxury homes in Las Vegas, Nevada, California, and Arizona with Dr. Jan Duffy, Berkshire Hathaway HomeServices. Live MLS search and private tours. Call (702) 842-1192.",
  alternates: { canonical: `${siteUrl}/luxury-homes` },
  openGraph: {
    title:
      "Luxury Home Finding | Dr. Jan Duffy · Berkshire Hathaway HomeServices",
    description:
      "Question-led luxury search across Las Vegas estates and BHHS-connected markets in California and Arizona.",
    url: `${siteUrl}/luxury-homes`,
  },
};

const faqs = [
  {
    question: "How do I search luxury homes with Dr. Jan Duffy?",
    answer:
      "Book a buyer consultation, filter live RealScout office listings in your price band, then schedule private showings. She handles comps, disclosures, and negotiation as your Berkshire Hathaway HomeServices agent.",
  },
  {
    question:
      "Why hire Berkshire Hathaway HomeServices for luxury real estate?",
    answer:
      "You get MLS discipline plus a national brand sellers and counsel recognize — with Dr. Jan Duffy keeping Las Vegas execution personal when your search also touches California or Arizona.",
  },
  {
    question: "What makes Dr. Jan Duffy unique for luxury buyers?",
    answer:
      "She leads with questions — view corridors, HOA reserves, remodel quality, and exit liquidity — before filling the calendar. Licensed since 2008, 35 years in Las Vegas, $127M+ career sales volume.",
  },
  {
    question: "Are luxury homes available below $2M in Las Vegas?",
    answer:
      "Yes. Southern Nevada luxury inventory spans entry estates near $1M through ultra-custom compounds. Use the listings below and refine with Dr. Jan on village rules and recent closed sales.",
  },
  {
    question: "Can California or Arizona buyers work with Dr. Jan on luxury?",
    answer:
      "Yes. She regularly guides relocating luxury buyers into Las Vegas and uses BHHS referrals when you still need listing or second-market support in California or Arizona.",
  },
];

export default function LuxuryHomesPage() {
  const faqSchema = generateFAQSchema(faqs);
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Luxury Homes Las Vegas — Dr. Jan Duffy",
    url: `${siteUrl}/luxury-homes`,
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
          brand="Ask Berkshire Homes · Dr. Jan Duffy"
          h1="Find luxury homes with Dr. Jan Duffy"
          subhead="Estates and elevated residences across Las Vegas — with Berkshire Hathaway HomeServices reach when your search includes Nevada, California, or Arizona."

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{
            label: "Buyer luxury path",
            href: "/buyers/luxury-homes-las-vegas",
          }}
        />

        <RealScoutOfficeWidget
          title="Luxury homes for sale — live office listings"
          subtitle="MLS inventory through Dr. Jan Duffy’s Berkshire Hathaway HomeServices office. Filter by price, then request a private tour."
          priceMin="1000000"
          priceMax="20000000"
          sortOrder="PRICE_HIGH"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/luxury-homes", "section-1")}
                alt={getPageImage("/luxury-homes", "section-2").alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                What makes Dr. Jan Duffy the luxury home-finding agent?
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Luxury is a process: criteria, comps, privacy, and a clean
                contract. Dr. Jan Duffy runs that process as a Berkshire
                Hathaway HomeServices Nevada Properties REALTOR® — not a
                rotating desk. Call{" "}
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
          </div>
        </section>

        <section className="py-16 md:py-20 bg-stone-100">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-3">
              Which markets does luxury search cover?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl leading-relaxed">
              Las Vegas is the execution center. Berkshire Hathaway HomeServices
              extends the conversation when buyers still compare California or
              Arizona.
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

        <section className="py-16 bg-white border-t border-stone-200">
          <div className="container mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                How do I go from shortlist to keys?
              </h2>
              <ol className="space-y-4 text-slate-700">
                <li>
                  <h3 className="font-semibold text-slate-900">
                    1. Buyer consultation
                  </h3>
                  <p className="text-sm mt-1">
                    Lock budget, privacy needs, and villages — including CA or
                    AZ move logistics.
                  </p>
                </li>
                <li>
                  <h3 className="font-semibold text-slate-900">
                    2. MLS shortlist via RealScout
                  </h3>
                  <p className="text-sm mt-1">
                    Use the office listings above, then pressure-test with
                    street-level comps.
                  </p>
                </li>
                <li>
                  <h3 className="font-semibold text-slate-900">
                    3. Private showing or office appointment
                  </h3>
                  <p className="text-sm mt-1">
                    Tour estates or sit down to structure the offer before you
                    write a number.
                  </p>
                </li>
              </ol>
              <p className="mt-6 text-sm text-slate-500">
                {agentStats.yearsInLasVegas} years in Las Vegas · Licensed since{" "}
                {agentStats.servingSince} · {agentStats.volumeClosed} career
                volume
              </p>
            </div>
            <div className="relative aspect-[16/11] overflow-hidden bg-stone-200">
              <Image
                src={pageImagePublicPath("/luxury-homes", "section-3")}
                alt={getPageImage("/luxury-homes", "hero").alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Luxury home-finding questions buyers ask"
          intro="Extractable answers for people searching estates in Las Vegas with Berkshire Hathaway HomeServices."
          items={faqs}
        />

        <CalendlyTrio
          heading="Use every Calendly path for luxury search"
          subheading="Consultation for strategy, showing for tours, in-person appointment for offer war-gaming."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
