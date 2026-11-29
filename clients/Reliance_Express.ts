import type { Client } from "../lib/client";

// The original hand-made proposal (Reliance Express Ltd., relianceexpress.ca),
// rebuilt with the updated skill. The hero clip was made for them: their
// logo is on the trailer. A carrier without a stated hiring need: no second
// door.
const client: Client = {
  slug: "Reliance_Express",
  locale: "en",
  lang: "en-CA",
  name: "Reliance",
  legalName: "Reliance Express Ltd.",

  logo: { width: 700, height: 307 },
  // Hand-tuned from the logo's gold gradient (#e0a500 -> #fdd400). Wide,
  // heavy type for a long-haul carrier.
  theme: {
    accent: "#fbc400",
    type: "industrial",
    overrides: {
      "--accent-hot": "#ffd633",
      "--accent-deep": "#8a6400",
      "--accent-on-dark": "#fbc400",
    },
  },

  seo: {
    title: "Reliance Express Ltd. — Freight & Logistics Across North America",
    description:
      "Toronto-based transportation and logistics. Local, regional and long-haul freight, expedited shipping and supply chain management across Canada and the United States.",
  },

  hero: {
    // Made for them: their logo is on the trailer.
    media: { kind: "video", name: "reliance-express" },
    label: "Reliance Express",
    eyebrow: "Toronto, Ontario — Canada",
    title: "Reliable Freight & Logistics Across North America",
    lede: "Reliance Express Ltd. — fast, safe and tailored transportation solutions, dispatched daily from the Greater Toronto Area.",
    panels: [
      {
        label: "Coverage",
        title: "Complete Transportation & Supply Chain Solutions",
        points: [
          {
            term: "Local & Regional Transport",
            detail: "Efficient coverage tailored to your regional logistics.",
          },
          {
            term: "Long-Haul Shipping",
            detail: "Seamless cross-border and long-distance hauling.",
          },
        ],
      },
      {
        label: "Performance",
        title: "Speed & Safety Without Compromise",
        points: [
          {
            term: "Expedited Shipping",
            detail: "Dedicated, time-sensitive delivery options.",
          },
          {
            term: "Safety-Focused Hauling",
            detail: "Committed to the highest safety and compliance standards.",
          },
        ],
      },
    ],
    closing: {
      label: "Partnership",
      title: "End-to-End Supply Chain Management",
      lede: "We map your supply chain, then build the transportation solution around it. Optimize your logistics today.",
    },
  },

  services: {
    eyebrow: "What we move",
    titleMark: "Seven ways",
    titleRest: "Reliance Express keeps your freight moving",
    lede: "From a single local drop to a managed cross-border programme, every service runs on the same fleet, the same dispatch desk and the same safety standard.",
    items: [
      {
        title: "Local Transportation",
        body: "Same-day and next-day moves across the Greater Toronto Area, with dispatch that knows the lanes, the docks and the traffic windows.",
        tags: ["Greater Toronto Area", "Same & next day"],
      },
      {
        title: "Regional Transportation",
        body: "Scheduled and on-demand freight within Ontario and the surrounding provinces and states, sized to your volume.",
        tags: ["Ontario & neighbours", "Scheduled or on demand"],
      },
      {
        title: "Long-Haul Transportation",
        body: "Coast-to-coast and cross-border hauling throughout North America, tracked from pickup to final delivery.",
        tags: ["North America", "Cross-border"],
      },
      {
        title: "Expedited Shipping",
        body: "Dedicated equipment and direct routing for time-sensitive freight that has to arrive fast, and on schedule.",
        tags: ["Dedicated equipment", "Direct routing"],
      },
      {
        title: "Supply Chain Management",
        body: "We analyse your logistics requirements end to end, then design the transportation programme that fits them.",
        tags: ["End to end", "Programme design"],
      },
      {
        title: "Transportation Solutions",
        body: "Custom-built plans for unusual lanes, seasonal peaks and shipment profiles that do not fit a standard rate card.",
        tags: ["Unusual lanes", "Seasonal peaks"],
      },
    ],
    feature: {
      title: "Safety-Focused Hauling",
      body: "Compliance, maintenance and driver standards held above the bar, because your freight and the road both depend on it.",
      tags: ["Compliance", "Maintenance", "Driver standards"],
    },
  },

  why: {
    title: "A carrier that behaves like part of your team",
    lede: "Reliance Express Ltd. is a Toronto-based transportation and logistics company serving shippers across Canada and the United States.",
    pillars: [
      {
        title: "Based in Toronto",
        body: "A Greater Toronto Area home base puts our fleet inside Canada's busiest freight corridor and a short run from the US border.",
      },
      {
        title: "One point of contact",
        body: "A single team handles quoting, dispatch and updates, so you are never chasing a shipment across three departments.",
      },
      {
        title: "Safety before speed",
        body: "Expedited never means improvised. Every urgent load still moves under the same safety and compliance standards.",
      },
      {
        title: "Built around your lanes",
        body: "We start from your supply chain rather than from our schedule, and shape the solution to the freight you actually move.",
      },
    ],
  },

  contact: {
    title: "Optimize your logistics today.",
    lede: "Tell us the lane, the freight and the deadline. We will come back with a transportation plan and a rate.",
    details: [
      { label: "Head office", value: "Toronto, Ontario, Canada" },
      { label: "Email", value: "info@relianceexpress.ca" },
      { label: "Coverage", value: "Canada & the United States" },
    ],
  },

  labels: { quote: "Get a Quote", call: "Call dispatch" },

  footerLocation: "Toronto, Ontario.",
};

export default client;
