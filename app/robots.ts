import { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

/** Explicit AI/search crawlers — AEO citation signal (see portfolio AEO rubric). */
const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "cohere-ai",
  "Applebot-Extended",
  "Amazonbot",
  "meta-externalagent",
  "meta-externalfetcher",
  "YouBot",
  "Diffbot",
  "CCBot",
  "Bytespider",
] as const;

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  const allowAll = { allow: "/" as const, disallow: ["/api/"] as string[] };

  return {
    rules: [
      { userAgent: "*", ...allowAll },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        ...allowAll,
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl.replace(/^https?:\/\//, ""),
  };
}
