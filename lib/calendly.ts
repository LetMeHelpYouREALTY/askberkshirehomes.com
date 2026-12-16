/**
 * Dr. Jan Duffy Calendly event types for home-finding journeys.
 * Verified live via Calendly API (active event types).
 */
export const CALENDLY_EVENTS = {
  buyerConsultation: {
    slug: "buyer-consultation-30-min",
    url: "https://calendly.com/drjanduffy/buyer-consultation-30-min",
    title: "Buyer Consultation",
    duration: "30 min",
    description:
      "Clarify budget, neighborhoods, and timing before you tour homes in Las Vegas, Nevada, California, or Arizona.",
    bestFor: "First call before searching",
  },
  showing: {
    slug: "showing",
    url: "https://calendly.com/drjanduffy/showing",
    title: "Home Showing",
    duration: "30 min",
    description:
      "Tour a property in person with Dr. Jan Duffy. Comps pulled before you walk through the door.",
    bestFor: "Ready to see a home",
  },
  appointment: {
    slug: "appointment",
    url: "https://calendly.com/drjanduffy/appointment",
    title: "In-Person Consultation",
    duration: "60 min",
    description:
      "Sit down at a Berkshire Hathaway HomeServices Nevada Properties office for a full strategy session.",
    bestFor: "Face-to-face planning",
  },
} as const;

export type CalendlyEventKey = keyof typeof CALENDLY_EVENTS;

export const CALENDLY_TRIO = [
  CALENDLY_EVENTS.buyerConsultation,
  CALENDLY_EVENTS.showing,
  CALENDLY_EVENTS.appointment,
] as const;
