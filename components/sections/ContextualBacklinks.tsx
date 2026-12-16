import Link from "next/link";
import { headers } from "next/headers";
import { getContextualBacklinks } from "@/lib/backlinks";

type ContextualBacklinksProps = {
  /** Override pathname when not using middleware header */
  pathname?: string;
  heading?: string;
};

/**
 * Internal backlink block for SEO topical clusters + reader navigation (AEO citations).
 */
export default async function ContextualBacklinks({
  pathname: pathnameProp,
  heading = "Related home-finding guides",
}: ContextualBacklinksProps) {
  const headersList = await headers();
  const pathname = pathnameProp ?? headersList.get("x-pathname") ?? "/";
  const links = getContextualBacklinks(pathname);

  if (links.length === 0) return null;

  return (
    <section
      className="border-t border-stone-200 bg-white py-10"
      aria-labelledby="contextual-backlinks-heading"
    >
      <div className="container mx-auto max-w-4xl px-4">
        <h2
          id="contextual-backlinks-heading"
          className="font-display text-xl text-slate-900 mb-4"
        >
          {heading}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-slate-800 font-medium text-sm no-underline hover:text-slate-950 hover:underline underline-offset-2"
              >
                {link.label}
              </Link>
              {link.reason ? (
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {link.reason}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
