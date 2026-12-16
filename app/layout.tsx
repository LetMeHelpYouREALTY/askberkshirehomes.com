import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import { agentInfo, officeInfo, siteConfig } from "@/lib/site-config";
import { canonicalForPath } from "@/lib/page-metadata";
import { getSiteUrl } from "@/lib/site-url";
import { REALSCOUT_SCRIPT_SRC } from "@/lib/realscout";
import { generateWebSiteSchema } from "@/lib/schema";
import {
  openGraphFields,
  twitterCardFields,
} from "@/lib/share-metadata";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "/";
  const siteUrl = getSiteUrl();
  const canonical = canonicalForPath(pathname);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: siteConfig.pageTitle,
      template: "%s | Ask Berkshire Homes · Dr. Jan Duffy",
    },
    description: siteConfig.description,
    keywords: [
      "Dr. Jan Duffy",
      "Berkshire Hathaway HomeServices Las Vegas",
      "luxury homes Las Vegas",
      "find a home Nevada",
      "California to Las Vegas realtor",
      "Arizona to Nevada home search",
      "BHHS Nevada Properties",
    ],
    alternates: {
      canonical,
    },
    openGraph: openGraphFields({
      title: siteConfig.pageTitle,
      description: siteConfig.description,
      url: canonical,
      siteName: `${siteConfig.name} · Dr. Jan Duffy`,
    }),
    twitter: twitterCardFields(
      siteConfig.pageTitle,
      siteConfig.description,
    ),
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteUrl = getSiteUrl();
  const webSiteSchema = generateWebSiteSchema();
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${siteUrl}/#agent`,
    name: agentInfo.name,
    url: siteUrl,
    telephone: "+17028421192",
    email: agentInfo.email,
    image: `${siteUrl}/Image/agent1.jpg`,
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: officeInfo.address.street,
      addressLocality: officeInfo.address.city,
      addressRegion: officeInfo.address.state,
      postalCode: officeInfo.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: officeInfo.coordinates.lat,
      longitude: officeInfo.coordinates.lng,
    },
    areaServed: [
      { "@type": "City", name: "Las Vegas" },
      { "@type": "State", name: "Nevada" },
      { "@type": "State", name: "California" },
      { "@type": "State", name: "Arizona" },
    ],
    memberOf: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: agentInfo.brokerage,
    },
    knowsAbout: [
      "Luxury home search",
      "Las Vegas real estate",
      "California relocation to Nevada",
      "Arizona to Nevada home buying",
      "Berkshire Hathaway HomeServices buyer representation",
    ],
  };

  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [webSiteSchema, localBusinessSchema],
            }),
          }}
        />
        <Script id="widget-tracker" strategy="afterInteractive">{`
          (function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function()
          {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"),
          (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i;
          e.parentNode.insertBefore(t,e);})
          (window,"https://widgetbe.com/agent",document,"widgetTracker");
          window.widgetTracker("create","WT-XQHVYQWW");
          window.widgetTracker("send","pageview");
        `}</Script>
        <Script src={REALSCOUT_SCRIPT_SRC} strategy="afterInteractive" />
        <link
          href="https://assets.calendly.com/assets/external/widget.css"
          rel="stylesheet"
        />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
        />
      </head>
      <body className="font-sans antialiased bg-stone-50 text-slate-900">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
