import Image from "next/image";
import { PAGE_IMAGES, type PageImageKey } from "@/lib/page-images";

type LuxuryContentSectionProps = {
  h2: string;
  children: React.ReactNode;
  imageKey?: PageImageKey;
  imageAlt?: string;
  /** Image on right by default; set true for left */
  reverse?: boolean;
  className?: string;
};

/**
 * H2 section with supporting luxury photo aligned to the copy (fair housing: architecture/amenities, not people proxies).
 */
export default function LuxuryContentSection({
  h2,
  children,
  imageKey = "luxuryExterior",
  imageAlt,
  reverse = false,
  className = "bg-white",
}: LuxuryContentSectionProps) {
  const image = PAGE_IMAGES[imageKey];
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
