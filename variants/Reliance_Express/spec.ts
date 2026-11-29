import client from "@/clients/Reliance_Express";

import { FONT, fromClient } from "../shared/from-client";
import type { Spec } from "../shared/spec";

/*
 * Reliance Express Ltd.: Toronto freight and logistics across Canada and the
 * US. Their gold, Manrope set heavy. The Panorama plate is a frame of the clip
 * made for them (their logo on the trailer). They name no lanes, so the Cotizador
 * quotes services. In English, like their page. All facts from
 * clients/Reliance_Express.ts.
 */

const EMAIL = "mailto:info@relianceexpress.ca";

const SERVICES = [
  "Local Transportation",
  "Regional Transportation",
  "Long-Haul Transportation",
  "Expedited Shipping",
  "Supply Chain Management",
];

const spec: Spec = {
  ...fromClient(client, [
    { label: "Head office", value: "Toronto, Ontario, Canada" },
    { label: "Email", value: "info@relianceexpress.ca", href: EMAIL },
    { label: "Coverage", value: "Canada & the United States" },
  ]),
  font: { display: FONT.manrope, body: FONT.manrope, weight: 800, tracking: "-0.035em" },

  palettes: {
    panorama: {
      bg: "#ffffff",
      surface: "#f2f3f5",
      ink: "#121418",
      muted: "#555a63",
      line: "#e1e3e7",
      accent: "#fbc400",
      onAccent: "#121418",
      accentText: "#8a6400",
    },
    cotizador: {
      bg: "#0f1a2b",
      surface: "#15233a",
      ink: "#f2f4f8",
      muted: "rgba(242, 244, 248, 0.7)",
      line: "rgba(242, 244, 248, 0.15)",
      accent: "#fbc400",
      onAccent: "#0f1a2b",
      accentText: "#fbc400",
    },
    recorrido: {
      bg: "#1b1812",
      surface: "#25211a",
      ink: "#f6f2ea",
      muted: "rgba(246, 242, 234, 0.7)",
      line: "rgba(246, 242, 234, 0.15)",
      accent: "#fbc400",
      onAccent: "#1b1812",
      accentText: "#fbc400",
    },
  },

  cta: "Get a Quote",
  call: { label: "Email", value: "info@relianceexpress.ca", href: EMAIL },

  hero: {
    place: "Toronto, Ontario",
    title: client.hero.title,
    lede: client.hero.lede,
    facts: [
      { term: "Toronto-based", detail: "Inside Canada's busiest freight corridor." },
      { term: "Canada & US", detail: "Local, regional and long-haul." },
      { term: "One point of contact", detail: "Quoting, dispatch and updates." },
    ],
  },
  centerpiece: {
    kind: "image",
    src: "/video/reliance-express/hero-poster.jpg",
    width: 1600,
    height: 900,
    alt: "A Reliance Express truck and trailer at a loading dock",
    caption: "Reliance Express on the road.",
  },

  quote: {
    title: "Build your quote",
    fields: [
      { id: "servicio", label: "Service", kind: "chips", options: SERVICES },
      { id: "origen", label: "Pickup", kind: "text", initial: "Toronto" },
      { id: "destino", label: "Delivery", kind: "text", placeholder: "City, province or state" },
      { id: "plazo", label: "Timing", kind: "chips", options: ["Standard", "Expedited"] },
    ],
    summary: "{servicio}: {origen} to {destino}, {plazo}",
  },

  journey: {
    title: "How your freight moves",
    lede: "One fleet, one dispatch desk and one safety standard, from the first call to final delivery.",
    stops: [
      {
        marker: "Plan",
        place: "Your supply chain",
        title: "Built around your lanes",
        body: "We start from your supply chain rather than from our schedule, and shape the solution to the freight you actually move.",
      },
      {
        marker: "Pickup",
        place: "Greater Toronto Area",
        title: "Dispatched daily",
        body: "Same-day and next-day moves across the GTA, with dispatch that knows the lanes, the docks and the traffic windows.",
      },
      {
        marker: "Haul",
        place: "Canada & the United States",
        title: "Regional to coast-to-coast",
        body: "Scheduled and on-demand regional freight, and long-haul, cross-border hauling throughout North America.",
        tags: ["Regional", "Long-haul", "Cross-border"],
      },
      {
        marker: "Safety",
        place: "Compliance",
        title: "Safety before speed",
        body: "Expedited never means improvised: every urgent load moves under the same safety and compliance standards.",
      },
      {
        marker: "Delivery",
        place: "Your dock",
        title: "Tracked to final delivery",
        body: "One team handles quoting, dispatch and updates, so you are never chasing a shipment.",
      },
    ],
  },
};

export default spec;
