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
  title: "New Construction Homes Las Vegas | Buyer Rep Dr. Jan Duffy",
  description:
    "Should you buy new construction in Las Vegas? Dr. Jan Duffy explains builder contracts, incentives, and free buyer representation. Call (702) 842-1192.",
  keywords: [
    "new construction Las Vegas",
    "new homes Henderson",
    "builder buyer agent",
    "Dr. Jan Duffy",
  ],
};

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "New Construction", url: "/new-construction" },
];

const faqs = [
  {
    question: "Do I need an agent for new construction?",
    answer:
      "Yes. The builder’s team does not negotiate for you. Dr. Jan Duffy reviews contracts and incentives while representing your interests as a Berkshire Hathaway HomeServices agent.",
  },
  {
    question: "Is buyer representation free on new builds?",
    answer:
      "Typically the builder pays the cooperating broker commission, so you get advocacy without a separate buyer-side fee. Confirm details for your community in consultation.",
  },
  {
    question: "New construction or resale?",
    answer:
      "It depends on incentives, closing timeline, and whether you need to move in a specific month. Dr. Jan Duffy runs both paths against your criteria.",
  },
  {
    question: "Can CA or AZ buyers purchase new construction in Nevada?",
    answer:
      "Yes. She coordinates remote approvals, visits, and timing if you are still selling out of state.",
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
          h1="Should you buy new construction — or is resale the smarter find?"
          subhead="Dr. Jan Duffy compares builder incentives, lot premiums, and timelines so you hire representation before you fall for a model home."
          imageKey="modernInterior"
          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "See MLS homes", href: "/listings" }}
        />

        <RealScoutOfficeWidget
          title="New and nearly-new homes on the MLS"
          subtitle="Including resale of recent builds. Filter with Dr. Jan Duffy’s BHHS office listings, then talk builder vs resale strategy."
          priceMin="400000"
          priceMax="3000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 space-y-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                Builder contracts need a buyer’s agent
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                Sales counselors work for the builder. Dr. Jan Duffy works for
                you — reviewing incentives, upgrade deadlines, and HOA documents
                under Berkshire Hathaway HomeServices. Buyer representation on
                new construction is typically at no additional cost to you
                because the builder pays the cooperating commission.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl text-slate-900 mb-4">
                Where new construction clusters
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-3xl">
                North Las Vegas, northwest master plans like Skye Canyon, and
                parts of Henderson still see active building. She compares those
                against turnkey resale so you do not overpay for a floor plan
                you could find ready this month. Call{" "}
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
          heading="New construction questions buyers ask first"
          intro="Clear answers before you visit a model home — and before you hire Dr. Jan Duffy."
          items={faqs}
        />

        <CalendlyTrio
          heading="Book time with Dr. Jan Duffy"
          subheading="Review builder options with a consultation, then schedule on-site showings."
          primary="buyerConsultation"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
