"use client";

import {
  CALENDLY_EVENTS,
  CALENDLY_TRIO,
  type CalendlyEventKey,
} from "@/lib/calendly";
import CalendlyWidget from "./CalendlyWidget";
import CalendlyButton from "./CalendlyButton";

type CalendlyTrioProps = {
  heading?: string;
  subheading?: string;
  /** When true, render three full inline embeds (heavier). Default: cards + one primary embed. */
  mode?: "cards" | "inline-all";
  primary?: CalendlyEventKey;
  className?: string;
};

/**
 * Maximizes use of the three home-finding Calendly event types:
 * Buyer Consultation, Home Showing, In-Person Appointment.
 */
export default function CalendlyTrio({
  heading = "Book time with Dr. Jan Duffy",
  subheading = "Three ways to start your home search — pick the meeting that matches where you are today.",
  mode = "cards",
  primary = "buyerConsultation",
  className = "",
}: CalendlyTrioProps) {
  const primaryEvent = CALENDLY_EVENTS[primary];

  if (mode === "inline-all") {
    return (
      <section
        className={`bg-slate-950 py-16 md:py-20 text-white ${className}`}
        aria-labelledby="calendly-trio-heading"
      >
        <div className="container mx-auto max-w-6xl px-4">
          <h2
            id="calendly-trio-heading"
            className="font-display text-3xl md:text-4xl mb-3"
          >
            {heading}
          </h2>
          <p className="text-stone-300 mb-10 max-w-2xl">{subheading}</p>
          <div className="grid gap-10 lg:grid-cols-3">
            {CALENDLY_TRIO.map((event) => (
              <div key={event.slug}>
                <h3 className="text-lg font-semibold mb-1">{event.title}</h3>
                <p className="text-sm text-stone-400 mb-4">
                  {event.duration} · {event.bestFor}
                </p>
                <CalendlyWidget url={event.url} height="620px" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`bg-slate-950 py-16 md:py-20 text-white ${className}`}
      aria-labelledby="calendly-trio-heading"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-10 max-w-3xl">
          <h2
            id="calendly-trio-heading"
            className="font-display text-3xl md:text-4xl mb-3"
          >
            {heading}
          </h2>
          <p className="text-stone-300 leading-relaxed">{subheading}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {CALENDLY_TRIO.map((event) => (
            <div
              key={event.slug}
              className="border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-amber-200/90 mb-3">
                {event.duration}
              </p>
              <h3 className="font-display text-xl mb-2">{event.title}</h3>
              <p className="text-sm text-stone-300 mb-6 leading-relaxed">
                {event.description}
              </p>
              <CalendlyButton
                url={event.url}
                text={`Schedule ${event.title}`}
                className="inline-flex w-full items-center justify-center border border-amber-200/40 bg-amber-100 text-slate-900 px-4 py-3 text-sm font-semibold hover:bg-white transition-colors no-underline"
              />
            </div>
          ))}
        </div>

        <div className="border border-white/10 bg-black/30 p-4 md:p-6">
          <h3 className="font-display text-xl mb-2">
            Preferred: {primaryEvent.title}
          </h3>
          <p className="text-sm text-stone-400 mb-4">
            {primaryEvent.description}
          </p>
          <CalendlyWidget url={primaryEvent.url} height="700px" />
        </div>
      </div>
    </section>
  );
}
