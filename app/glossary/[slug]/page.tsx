import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import LuxuryContentSection from "@/components/sections/LuxuryContentSection";
import RealScoutOfficeWidget from "@/components/realscout/RealScoutOfficeWidget";
import CalendlyTrio from "@/components/calendly/CalendlyTrio";
import NapStrip from "@/components/sections/NapStrip";
import {
  GLOSSARY_TERMS,
  getGlossaryTerm,
  type GlossaryTerm,
} from "@/lib/glossary-terms";
import { agentInfo, siteConfig } from "@/lib/site-config";
import { getSiteUrl } from "@/lib/site-url";
import { pageThemeDescription } from "@/lib/site-theme";
import { openGraphFields, twitterCardFields } from "@/lib/share-metadata";

type GlossaryTermPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return GLOSSARY_TERMS.map((term) => ({ slug: term.slug }));
}

export async function generateMetadata({
  params,
}: GlossaryTermPageProps): Promise<Metadata> {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  if (!term) {
    return { title: "Term not found" };
  }
  const siteUrl = getSiteUrl();
  const canonical = `${siteUrl}/glossary/${slug}`;
  const title = `${term.term} — Nevada Real Estate Glossary`;
  const description = pageThemeDescription(term.shortDefinition);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: openGraphFields({
      title,
      description,
      url: canonical,
      siteName: `${siteConfig.name} · Dr. Jan Duffy`,
    }),
    twitter: twitterCardFields(title, description),
  };
}

function RelatedTerms({ term }: { term: GlossaryTerm }) {
  if (!term.relatedSlugs?.length) {
    return null;
  }
  const related = term.relatedSlugs
    .map((slug) => getGlossaryTerm(slug))
    .filter((t): t is GlossaryTerm => Boolean(t));

  if (related.length === 0) {
    return null;
  }

  return (
    <div className="mt-10 pt-8 border-t border-slate-200">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">
        Related terms
      </h2>
      <ul className="flex flex-wrap gap-3">
        {related.map((r) => (
          <li key={r.slug}>
            <Link
              href={`/glossary/${r.slug}`}
              className="text-blue-700 hover:underline text-sm font-medium"
            >
              {r.term}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function GlossaryTermPage({
  params,
}: GlossaryTermPageProps) {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  if (!term) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const definedTermSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.term,
    description: term.shortDefinition,
    url: `${siteUrl}/glossary/${slug}`,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: siteConfig.h1,
      url: siteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSchema) }}
      />
      <Navbar />
      <main id="main-content">
        <LuxuryPageHero
          brand="Dr. Jan Duffy · Berkshire Hathaway HomeServices"
          h1={term.term}
          subhead={term.shortDefinition}

          primaryCta={{
            label: "Book Buyer Consultation",
            calendly: "buyerConsultation",
          }}
          secondaryCta={{ label: "All glossary terms", href: "/glossary" }}
        />

        <RealScoutOfficeWidget
          title="Search Las Vegas homes for sale"
          subtitle="MLS listings with Dr. Jan Duffy’s Berkshire Hathaway HomeServices office while you review contract terms."
          priceMin="350000"
          priceMax="2500000"
        />

        
        <LuxuryContentSection
          sectionIndex={0}
          h2={`What ${term.term} means for your Nevada purchase`}
        >
          <div className="space-y-4">
            {term.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </LuxuryContentSection>

        <section className="py-12 bg-stone-50">
          <article className="container mx-auto px-4 max-w-3xl">
            <Link
              href="/glossary"
              className="text-slate-800 text-sm font-medium hover:underline mb-6 inline-block"
            >
              ← All glossary terms
            </Link>
            <RelatedTerms term={term} />
            <h3 className="font-display text-xl text-slate-900 mt-10 mb-3">
              Ask Dr. Jan how this applies to your search
            </h3>
            <p className="text-slate-600 text-sm">
              Call{" "}
              <a
                href={agentInfo.phoneTel}
                className="font-medium text-slate-900"
              >
                {agentInfo.phone}
              </a>{" "}
              — Berkshire Hathaway HomeServices buyer representation for Las
              Vegas, California, and Arizona relocators.
            </p>
          </article>
        </section>

        <CalendlyTrio primary="buyerConsultation" />
        <NapStrip />
      </main>
      <Footer />
    </>
  );
}
