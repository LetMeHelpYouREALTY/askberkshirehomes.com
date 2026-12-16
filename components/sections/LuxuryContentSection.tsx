import Image from "next/image";
import { headers } from "next/headers";
import { PAGE_IMAGES, type PageImageKey } from "@/lib/page-images";
import {
  getPageImage,
  type PageImageSlot,
} from "@/lib/route-page-images";

type LuxuryContentSectionProps = {
  h2: string;
  children: React.ReactNode;
  /** 0-based section index → section-1..3 image for this route */
  sectionIndex?: number;
  /** Legacy override */
  imageKey?: PageImageKey;
  imageAlt?: string;
  pagePath?: string;
  /** Image on right by default; set true for left */
  reverse?: boolean;
  className?: string;
};

function slotForSectionIndex(index: number): PageImageSlot {
  if (index <= 0) {
    return "section-1";
  }
  if (index === 1) {
    return "section-2";
  }
  return "section-3";
}

/**
 * H2 section with per-route luxury photo (fair housing: architecture/amenities).
 */
export default async function LuxuryContentSection({
  h2,
  children,
  sectionIndex = 0,
  imageKey,
  imageAlt,
  pagePath: pagePathProp,
  reverse = false,
  className = "bg-white",
}: LuxuryContentSectionProps) {
  const headerList = await headers();
  const pagePath = pagePathProp ?? headerList.get("x-pathname") ?? "/";

  const image = imageKey
    ? PAGE_IMAGES[imageKey]
    : getPageImage(pagePath, slotForSectionIndex(sectionIndex));
  const alt = imageAlt ?? image.alt;

  return (
    <section className={`py-14 md:py-16 ${className}`}>
      <div className="container mx-auto max-w-6xl px-4">
        <div
          className={`grid gap-10 lg:gap-14 items-center lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
        >
          <div>
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
              {h2}
            </h2>
            <div className="text-slate-600 leading-relaxed space-y-4 text-base">
              {children}
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200 shadow-lg">
            <Image
              src={image.src}
              alt={alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}