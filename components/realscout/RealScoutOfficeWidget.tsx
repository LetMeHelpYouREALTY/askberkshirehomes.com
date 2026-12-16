"use client";

import { REALSCOUT_AGENT_ID } from "@/lib/realscout";

type RealScoutOfficeWidgetProps = {
  title?: string;
  subtitle?: string;
  priceMin?: string;
  priceMax?: string;
  sortOrder?: "NEWEST" | "PRICE_LOW" | "PRICE_HIGH";
  className?: string;
};

/**
 * RealScout office listings — place immediately below each page hero.
 */
export default function RealScoutOfficeWidget({
  title = "Homes for Sale — Search with Dr. Jan Duffy",
  subtitle = "Live MLS inventory through Berkshire Hathaway HomeServices. Filter by price, then book a showing.",
  priceMin = "400000",
  priceMax = "5000000",
  sortOrder = "NEWEST",
  className = "",
}: RealScoutOfficeWidgetProps) {
  return (
    <section
      className={`border-y border-stone-200 bg-stone-50 py-12 md:py-16 ${className}`}
      aria-labelledby="realscout-office-heading"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-8 max-w-3xl">
          <h2
            id="realscout-office-heading"
            className="font-display text-2xl md:text-3xl text-slate-900"
          >
            {title}
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed">{subtitle}</p>
        </div>
        <div
          className="realscout-office-embed w-full"
          role="region"
          aria-label="MLS home listings search widget"
          dangerouslySetInnerHTML={{
            __html: `<realscout-office-listings
              agent-encoded-id="${REALSCOUT_AGENT_ID}"
              sort-order="${sortOrder}"
              listing-status="For Sale"
              property-types=",SFR,MF,TC,CND"
              price-min="${priceMin}"
              price-max="${priceMax}"
            ></realscout-office-listings>`,
          }}
        />
      </div>
    </section>
  );
}
