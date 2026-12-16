"use client";

import { Button } from "@/components/ui/button";
import { REALSCOUT_AGENT_ID, REALSCOUT_SEARCH_URL } from "@/lib/realscout";

type RealScoutListingsProps = {
  title?: string;
  subtitle?: string;
  priceMin?: string;
  priceMax?: string;
};

/** Featured office listings block (use RealScoutOfficeWidget directly under heroes). */
export default function RealScoutListings({
  title = "Featured Properties",
  subtitle = "Exceptional homes in Las Vegas and Henderson — searched with Dr. Jan Duffy",
  priceMin = "500000",
  priceMax = "3000000",
}: RealScoutListingsProps) {
  return (
    <section className="py-16 md:py-24 bg-stone-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-3">
              {title}
            </h2>
            <p className="text-slate-600 text-lg">{subtitle}</p>
          </div>
          <Button asChild variant="outline">
            <a
              href={REALSCOUT_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View all properties
            </a>
          </Button>
        </div>

        <p className="sr-only">
          Live MLS listings for Las Vegas and Henderson from Dr. Jan Duffy&apos;s
          office.
        </p>
        <div
          role="region"
          aria-label="Featured MLS home listings"
          dangerouslySetInnerHTML={{
            __html: `<realscout-office-listings 
              agent-encoded-id="${REALSCOUT_AGENT_ID}" 
              sort-order="NEWEST" 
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
