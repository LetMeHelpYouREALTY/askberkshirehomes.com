import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import {
  agentInfo,
  officeInfo,
  siteConfig,
  serviceMarkets,
} from "@/lib/site-config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const explore = [
    { href: "/buyers", label: "Buy a home" },
    { href: "/luxury-homes", label: "Luxury homes" },
    { href: "/sellers", label: "Sell a home" },
    { href: "/relocation", label: "CA & AZ relocation" },
    { href: "/neighborhoods", label: "Las Vegas neighborhoods" },
    { href: "/faq", label: "Home-finding questions" },
    {
      href: "/why-berkshire-hathaway",
      label: "Why Berkshire Hathaway HomeServices",
    },
    { href: "/glossary", label: "Nevada terms glossary" },
  ];

  return (
    <footer className="bg-slate-950 text-white">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div className="lg:col-span-1">
            <h3 className="font-display text-2xl mb-3">{siteConfig.name}</h3>
            <p className="text-stone-300 mb-4 text-sm leading-relaxed">
              Luxury home search questions answered by {agentInfo.name},{" "}
              {agentInfo.title} at {agentInfo.brokerage}. Serving Las Vegas,
              Nevada, California, and Arizona buyers.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-[0.16em] text-amber-100/90 mb-4">
              Explore
            </h3>
            <ul className="space-y-2">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-stone-300 hover:text-white transition-colors text-sm no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-[0.16em] text-amber-100/90 mb-4">
              Markets
            </h3>
            <ul className="space-y-2">
              {serviceMarkets.map((market) => (
                <li key={market.slug} className="text-stone-300 text-sm">
                  <span className="text-white font-medium">{market.name}</span>
                  <span className="block text-stone-400 text-xs mt-0.5">
                    {market.focus}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-[0.16em] text-amber-100/90 mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin
                  className="h-5 w-5 mr-3 text-amber-200/80 flex-shrink-0 mt-0.5"
                  aria-hidden
                />
                <span className="text-stone-300 text-sm">
                  {officeInfo.address.full}
                </span>
              </li>
              <li className="flex items-center">
                <Phone
                  className="h-5 w-5 mr-3 text-amber-200/80 flex-shrink-0"
                  aria-hidden
                />
                <Link
                  href={agentInfo.phoneTel}
                  className="text-stone-300 hover:text-white transition-colors text-sm no-underline"
                >
                  {agentInfo.phone}
                </Link>
              </li>
              <li className="flex items-center">
                <Mail
                  className="h-5 w-5 mr-3 text-amber-200/80 flex-shrink-0"
                  aria-hidden
                />
                <Link
                  href={`mailto:${agentInfo.email}`}
                  className="text-stone-300 hover:text-white transition-colors text-sm no-underline"
                >
                  {agentInfo.email}
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-xs text-stone-300">
              License {agentInfo.license}
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-stone-300 text-sm text-center md:text-left">
              © {currentYear} {siteConfig.name}. All Rights Reserved. Equal
              Housing Opportunity.
            </p>
            <p className="text-stone-300 text-xs text-center md:text-right max-w-xl">
              {agentInfo.name} is a REALTOR® with {agentInfo.brokerage}.
              Berkshire Hathaway HomeServices is a registered trademark.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
