import { siteConfig } from "@/lib/site-config";

/** Canonical sitewide messaging — SEO default description and visible theme line */
export const SITE_THEME_LINE = siteConfig.description;

/** Meta description: page-specific hook + canonical theme (deduped if already present). */
export function pageThemeDescription(pageHook: string): string {
  const hook = pageHook.trim().replace(/\s+/g, " ");
  if (!hook || hook.includes("Ask the right questions before you buy")) {
    return SITE_THEME_LINE;
  }
  const end = hook.endsWith(".") ? "" : ".";
  return `${hook}${end} ${SITE_THEME_LINE}`;
}

/** Shorter hero subhead variant when the H1 already states the topic */
export const SITE_THEME_SUBHEAD =
  "Ask the right questions before you buy in Las Vegas, Nevada, California, or Arizona — with Dr. Jan Duffy, Berkshire Hathaway HomeServices Nevada Properties. Call (702) 842-1192.";
