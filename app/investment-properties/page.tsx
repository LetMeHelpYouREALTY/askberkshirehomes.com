import type { Metadata } from "next";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import RealScoutOfficeWidget from "@/components/realscout/RealScoutOfficeWidget";
import HomeFindingQuestions from "@/components/sections/HomeFindingQuestions";
import CalendlyTrio from "@/components/calendly/CalendlyTrio";
import NapStrip from "@/components/sections/NapStrip";
import SchemaScript from "@/components/SchemaScript";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  combineSchemas,
} from "@/lib/schema";
import { agentInfo } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Las Vegas Investment Properties | Find Rentals with Dr. Jan Duffy",
  description:
    "How do you find a Las Vegas investment property that actually cash-flows? Dr. Jan Duffy answers rent comps, HOA caps, and 1031 timing. Call (702) 842-1192.",
  keywords: [
    "Las Vegas investment property",
    "rental property Las Vegas",
    "1031 exchange Nevada",
    "Dr. Jan Duffy",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Investment Properties", url: "/investment-properties" },
];

const faqs = [
  {
    question: "Where do Las Vegas investors look first?",
    answer:
      "Many start in North Las Vegas and select Henderson corridors for rent demand, then compare HOA rental caps. Dr. Jan Duffy customizes that map to your capital and risk tolerance.",
  },
  {
    question: "Can she help with 1031 exchanges from California or Arizona?",
    answer:
      "Yes. She coordinates Nevada replacement property search while you work with your QI and outbound agent — BHHS referrals help keep both sides aligned.",
  },
  {
    question: "How do HOAs affect rentals?",
    answer:
      "Some communities limit leases or minimum terms. Those rules are reviewed before you offer so you do not buy a non-rentable asset.",
  },
  {
    question: "What is the first step?",
    answer:
      "Book a consultation with your target cap rate and cash budget, filter listings above, then tour only the properties that clear your worksheet.",
  },
];

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateFAQSchema(faqs),
);

export default function Page() {
  return (
    <>
      <SchemaScript schema={pageSchemas} />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Ask Berkshire Homes · Dr. Jan Duffy"
          h1="How do you find a Las Vegas investment property that fits the numbers?"
          subhead="Rent comps, HOA rental rules, and Nevada tax context — Dr. Jan Duffy helps investors shortlist before emotion takes over."
          imageKey="classicHome"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "Browse listings", href: "/listings" }}
        />

        <RealScoutOfficeWidget
          title="Properties to underwrite next"
          subtitle="MLS inventory through Dr. Jan Duffy’s Berkshire Hathaway HomeServices office. Filter, then pressure-test rents in consultation."
          priceMin="250000"
          priceMax="2000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Underwrite before you tour
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Cap rates and rent estimates vary by ZIP and HOA. Dr. Jan Duffy
                focuses your search on streets that match your target return —
                including North Las Vegas entry product and Henderson mid-market
                rentals — then schedules efficient showing days.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                Why investors hire Dr. Jan Duffy
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Berkshire Hathaway HomeServices brings process and network; she
                brings local rent texture and CA/AZ 1031 coordination when your
                relinquished property is out of state. Call{" "}
                <a
                  href={agentInfo.phoneTel}
                  className="font-medium text-slate-900 underline-offset-2 hover:underline"
                >
                  {agentInfo.phone}
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Investment questions before you hire a realtor"
          intro="Direct answers for investors searching Las Vegas — and weighing Berkshire Hathaway HomeServices representation with Dr. Jan Duffy."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Align numbers and tours — consultation or in-person appointment."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
