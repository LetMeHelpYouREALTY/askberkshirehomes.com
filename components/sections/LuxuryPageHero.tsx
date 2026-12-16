import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { Phone } from "lucide-react";
import { agentInfo } from "@/lib/site-config";
import { PAGE_IMAGES, type PageImageKey } from "@/lib/page-images";
import { getPageImage } from "@/lib/route-page-images";
import { CALENDLY_EVENTS } from "@/lib/calendly";
import CalendlyButton from "@/components/calendly/CalendlyButton";

export type LuxuryPageHeroProps = {
  brand?: string;
  h1: string;
  subhead: string;
  /** Legacy override — prefer per-route hero under /Image/pages/ */
  imageKey?: PageImageKey;
  imageSrc?: string;
  imageAlt?: string;
  /** Optional pathname when not available via middleware (e.g. tests) */
  pagePath?: string;
  primaryCta?: {
    label: string;
    href?: string;
    calendly?: keyof typeof CALENDLY_EVENTS;
  };
  secondaryCta?: { label: string; href: string };
};

function resolveHeroImage({
  pagePath,
  imageSrc,
  imageAlt,
  imageKey,
  h1,
}: Pick<
  LuxuryPageHeroProps,
  "pagePath" | "imageSrc" | "imageAlt" | "imageKey" | "h1"
>) {
  if (imageSrc) {
    return { src: imageSrc, alt: imageAlt ?? h1 };
  }
  if (imageKey) {
    const img = PAGE_IMAGES[imageKey];
    return { src: img.src, alt: imageAlt ?? img.alt };
  }
  const path = pagePath ?? "/";
  return getPageImage(path, "hero");
}

/** Full-bleed hero with per-route photography under /public/Image/pages/. */
export default async function LuxuryPageHero(props: LuxuryPageHeroProps) {
  const {
    brand = "Dr. Jan Duffy · Berkshire Hathaway HomeServices",
    h1,
    subhead,
    imageKey,
    imageSrc,
    imageAlt,
    pagePath: pagePathProp,
    primaryCta = {
      label: "Book Buyer Consultation",
      calendly: "buyerConsultation",
    },
    secondaryCta,
  } = props;

  const headerList = await headers();
  const pagePath = pagePathProp ?? headerList.get("x-pathname") ?? "/";
  const image = resolveHeroImage({
    pagePath,
    imageSrc,
    imageAlt,
    imageKey,
    h1,
  });

  return (
    <section
      className="relative min-h-[78vh] w-full overflow-hidden bg-slate-900 text-white"
      style={{
        backgroundImage: `url(${image.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        className="object-cover object-center z-0"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-r from-slate-950/75 via-slate-950/50 to-slate-950/25"
        aria-hidden
      />
      <div className="relative z-10 flex min-h-[78vh] items-end">
        <div className="container mx-auto px-4 pb-16 pt-32 md:pb-20 md:pt-36 max-w-6xl">
          <p className="mb-4 text-xs md:text-sm uppercase tracking-[0.28em] text-amber-50">
            {brand}
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl max-w-4xl leading-[1.08] mb-5">
            {h1}
          </h1>
          <p className="max-w-2xl text-base md:text-lg text-stone-100 leading-relaxed mb-8">
            {subhead}
          </p>
          <div className="flex flex-wrap gap-3">
            {primaryCta.calendly ? (
              <CalendlyButton
                url={CALENDLY_EVENTS[primaryCta.calendly].url}
                text={primaryCta.label}
                className="inline-flex items-center justify-center bg-amber-100 text-slate-900 px-6 py-3 text-sm font-semibold hover:bg-white transition-colors no-underline"
              />
            ) : primaryCta.href ? (
              <Link
                href={primaryCta.href}
                className="inline-flex items-center justify-center bg-amber-100 text-slate-900 px-6 py-3 text-sm font-semibold hover:bg-white transition-colors no-underline"
              >
                {primaryCta.label}
              </Link>
            ) : null}
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center justify-center border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors no-underline"
              >
                {secondaryCta.label}
              </Link>
            ) : (
              <a
                href={agentInfo.phoneTel}
                className="inline-flex items-center gap-2 border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors no-underline"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call {agentInfo.phone}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
