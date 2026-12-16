import { agentInfo, officeInfo } from "@/lib/site-config";
import { SITE_THEME_LINE } from "@/lib/site-theme";
import ContextualBacklinks from "./ContextualBacklinks";

/** Visible NAP matching GBP + contextual internal links — required on every page */
export default function NapStrip() {
  return (
    <>
      <ContextualBacklinks />
      <section
        className="border-t border-stone-200 bg-amber-50/40 py-8"
        aria-label="Home-finding theme"
      >
        <div className="container mx-auto max-w-3xl px-4 text-center text-sm md:text-base text-slate-700 leading-relaxed">
          {SITE_THEME_LINE}
        </div>
      </section>
      <section
        className="border-t border-stone-200 bg-stone-50 py-10"
        aria-label="Business contact information"
      >
        <div className="container mx-auto max-w-4xl px-4 text-center text-sm text-slate-600">
          <p className="font-semibold text-slate-900">
            {agentInfo.name}, {agentInfo.title} · {agentInfo.brokerage}
          </p>
          <p className="mt-2">{officeInfo.address.full}</p>
          <p className="mt-2">
            <a
              href={agentInfo.phoneTel}
              className="text-slate-900 font-medium no-underline hover:underline"
            >
              {agentInfo.phone}
            </a>
            {" · "}
            <a
              href={`mailto:${agentInfo.email}`}
              className="text-slate-900 font-medium no-underline hover:underline"
            >
              {agentInfo.email}
            </a>
          </p>
          <p className="mt-2 text-xs text-slate-500">
            License {agentInfo.license}
          </p>
        </div>
      </section>
    </>
  );
}
