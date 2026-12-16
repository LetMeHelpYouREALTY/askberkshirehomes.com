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

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Dr. Jan Duffy | Book a Home Finding Appointment",
  description:
    "Contact Dr. Jan Duffy at Berkshire Hathaway HomeServices to book a buyer consultation, home showing, or in-person appointment. Call (702) 842-1192.",
  keywords: [
    "contact Dr. Jan Duffy",
    "Las Vegas realtor appointment",
    "Berkshire Hathaway HomeServices contact",
    "schedule home showing Las Vegas",
  ],
});

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  mainEntity: {
    "@type": "RealEstateAgent",
    name: agentInfo.name,
    telephone: "+17028421192",
    email: agentInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: officeInfo.address.street,
      addressLocality: officeInfo.address.city,
      addressRegion: officeInfo.address.state,
      postalCode: officeInfo.address.zip,
      addressCountry: "US",
    },
  },
};

const contactFaqs = [
  {
    question:
      "What should I expect in a first consultation with Dr. Jan Duffy?",
    answer:
      "A no-pressure conversation about budget, neighborhoods, timeline, and whether you are relocating from California or Arizona. You leave with next steps — RealScout shortlist criteria, financing referrals, or a showing date.",
  },
  {
    question: "Do I need pre-approval before booking a home showing?",
    answer:
      "Pre-approval strengthens offers, but it is not required for an initial consultation. Dr. Jan can connect you with lenders after the first call if you have not started financing yet.",
  },
  {
    question: "How fast does Dr. Jan respond?",
    answer:
      "Calls, texts, and emails to (702) 842-1192 typically get a reply within two hours during office hours (9am–6pm). For same-day tours, texting is usually fastest.",
  },
  {
    question: "Where is the Berkshire Hathaway HomeServices office?",
    answer: `In-person appointments meet at ${officeInfo.address.full}. Use Calendly below for a 60-minute office session, or call ${agentInfo.phone} to confirm parking and arrival.`,
  },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Ask Berkshire Homes · Dr. Jan Duffy"
          h1="Ready to ask the next home-finding question?"
          subhead="Book a buyer consultation, schedule a home showing, or meet in person at Berkshire Hathaway HomeServices Nevada Properties. Call (702) 842-1192."

          primaryCta={{
            label: "Book In-Person Appointment",
            calendly: "appointment",
          }}
        />

        <RealScoutOfficeWidget
          title="Search listings while you book time with Dr. Jan"
          subtitle="Live MLS inventory from the Berkshire Hathaway HomeServices office — shortlist homes, then lock a showing."
          priceMin="400000"
          priceMax="8000000"
        />

        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
                How do you reach Dr. Jan Duffy today?
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Choose the channel that matches urgency. Strategy questions fit
                a consultation; a specific address fits a showing; complex
                relocation plans fit an in-person appointment.
              </p>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Phone / text
                  </h3>
                  <p className="text-slate-600 text-sm">
                    <a
                      href={agentInfo.phoneTel}
                      className="font-semibold text-slate-900 hover:underline"
                    >
                      {agentInfo.phone}
                    </a>{" "}
                    — available seven days, 9am–6pm; after hours by appointment.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Email
                  </h3>
                  <p className="text-slate-600 text-sm">
                    <a
                      href={`mailto:${agentInfo.email}`}
                      className="font-semibold text-slate-900 hover:underline"
                    >
                      {agentInfo.email}
                    </a>{" "}
                    — typical reply within two business hours.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Office
                  </h3>
                  <address className="not-italic text-slate-600 text-sm leading-relaxed">
                    {officeInfo.address.street}
                    <br />
                    {officeInfo.address.city}, {officeInfo.address.state}{" "}
                    {officeInfo.address.zip}
                  </address>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Hours
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Mon–Fri 9:00 AM–6:00 PM · Sat–Sun 10:00 AM–4:00 PM ·
                    evenings by appointment
                  </p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps/dir//9406+W+Lake+Mead+Blvd+Suite+100,+Las+Vegas,+NV+89134"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex bg-slate-900 text-white px-5 py-3 text-sm font-semibold no-underline hover:bg-slate-800"
                >
                  Get directions
                </a>
                <Link
                  href="/about"
                  className="inline-flex border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 no-underline hover:bg-stone-50"
                >
                  About Dr. Jan
                </Link>
              </div>
            </div>
            <div className="space-y-6">
              <div className="relative aspect-[16/11] overflow-hidden bg-stone-200">
                <Image
                  src={pageImagePublicPath("/contact", "section-1")}
                  alt={getPageImage("/contact", "section-2").alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="overflow-hidden border border-stone-200">
                <iframe
                  src="https://maps.google.com/maps?q=9406+W+Lake+Mead+Blvd+Suite+100,+Las+Vegas,+NV+89134&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Berkshire Hathaway HomeServices Nevada Properties office map"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-stone-100">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-3">
              Which Calendly path should you pick?
            </h2>
            <p className="text-slate-600 mb-10 max-w-2xl">
              All three event types below are live. Use the full inline booking
              grid for contact page convenience — or call {agentInfo.phone} if
              you need same-day help.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <article className="bg-white border border-stone-200 p-6">
                <h3 className="font-display text-xl text-slate-900 mb-2">
                  Buyer consultation
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  30 minutes to align budget, markets, and must-haves across Las
                  Vegas, Nevada, California, or Arizona intent.
                </p>
              </article>
              <article className="bg-white border border-stone-200 p-6">
                <h3 className="font-display text-xl text-slate-900 mb-2">
                  Home showing
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Tour a specific property with comps prepared before you walk
                  through the door.
                </p>
              </article>
              <article className="bg-white border border-stone-200 p-6">
                <h3 className="font-display text-xl text-slate-900 mb-2">
                  In-person appointment
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  60-minute strategy session at the W Lake Mead Blvd office —
                  ideal for relocation and multi-property plans.
                </p>
              </article>
            </div>
          </div>
        </section>

        <HomeFindingQuestions
          heading="Contact questions before you book"
          intro="Quick answers so you pick the right meeting type the first time."
          items={contactFaqs}
        />

        <CalendlyTrio
          mode="inline-all"
          heading="Book every meeting type with Dr. Jan Duffy"
          subheading="Buyer consultation, home showing, and in-person appointment — all three Calendly embeds are available here."
          primary="appointment"
        />

        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
