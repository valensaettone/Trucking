import type { Client } from "../lib/client";

// Stonex Inc (stonexlogisticsgroup.com, offline when this was made): a small
// for-hire motor carrier in Fontana, California, in the Inland Empire. Public
// record: USDOT 4520665 and MC 1791108, active. Their site was down, so the
// services are those of an interstate truckload carrier with that authority;
// no equipment type, years, lanes or fleet size are claimed. No second door:
// nothing says they are hiring.
const client: Client = {
  slug: "Stonex",
  locale: "en",
  lang: "en-US",
  name: "Stonex",
  legalName: "Stonex Inc",
  website: "https://stonexlogisticsgroup.com",

  // Their logo is a round badge: gold and chrome "SX" with a truck on a black
  // field. The only copy is the avatar on their email (180 px JPG), too small
  // to use; logo-source.svg redraws it in vector (Georgia,
  // Times New Roman and Engravers MT) and logo.png is rendered from it at 480 px.
  // Badge, so it keeps its colours on dark.
  logo: { width: 478, height: 478, onDark: "original" },
  // The gold of the badge, darkened so white text on it reads. Wide, heavy
  // grotesk for a truckload carrier.
  theme: { accent: "#9a7234", type: "industrial" },

  seo: {
    title: "Stonex Inc — Truckload Carrier in Fontana, California",
    description:
      "Stonex Inc is a for-hire truckload carrier based in Fontana, California, in the Inland Empire. Interstate authority USDOT 4520665, MC 1791108. Call 1-888-928-7499 for a quote.",
  },

  hero: {
    media: {
      kind: "words",
      words: ["Fontana", "Inland Empire", "Full truckload", "Interstate", "USDOT 4520665", "MC 1791108", "Dispatch"],
    },
    label: "Stonex",
    eyebrow: "Fontana, California — United States",
    title: "Your freight, out of the Inland Empire",
    lede: "Stonex Inc is a for-hire truckload carrier based in Fontana, California, with active interstate authority. One call to dispatch and your load is covered.",
    panels: [
      {
        label: "Authority",
        title: "Licensed to haul across state lines",
        points: [
          { term: "USDOT 4520665", detail: "Registered with the FMCSA as an interstate for-hire carrier." },
          { term: "MC 1791108", detail: "Active operating authority, ready for your carrier setup." },
        ],
      },
      {
        label: "Service",
        title: "A small carrier that picks up the phone",
        points: [
          { term: "Direct line", detail: "You talk to the people who dispatch and drive your load, not a call center." },
          { term: "Updates on the road", detail: "Pickup, transit and delivery confirmed as they happen." },
        ],
      },
    ],
    closing: {
      label: "Dispatch",
      title: "Call dispatch for a rate",
      lede: "Tell us where it picks up, where it delivers and when. We come back with a rate.",
    },
  },

  services: {
    eyebrow: "What we do",
    titleMark: "Truckload freight",
    titleRest: "from Southern California and back",
    lede: "Based in Fontana, between the ports, the warehouses of the Inland Empire and the interstates that leave California.",
    items: [
      {
        title: "Full truckload",
        body: "One shipper, one load, one truck: picked up and delivered without transfers.",
        tags: ["Dock to dock", "No transfers"],
      },
      {
        title: "Local and regional",
        body: "Runs across Southern California and the Inland Empire, between warehouses, distribution centers and customers.",
        tags: ["Inland Empire", "Southern California"],
      },
      {
        title: "Interstate",
        body: "Active interstate authority to take your freight out of California and bring loads back.",
        tags: ["USDOT 4520665", "MC 1791108"],
      },
      {
        title: "Loads for brokers",
        body: "Carrier packet on request, so brokers can set us up and book a load.",
        tags: ["Carrier packet", "Fast setup"],
      },
    ],
    feature: {
      title: "Based in Fontana",
      body: "Fontana sits on the I-10 and next to the I-15, in the middle of the Inland Empire's warehouse district: a short run from the docks and on the way out of state.",
      tags: ["I-10", "I-15", "Inland Empire"],
    },
  },

  why: {
    title: "A carrier you can reach",
    lede: "Small enough that your load gets full attention, licensed to take it anywhere in the country.",
    pillars: [
      { title: "Licensed and active", body: "USDOT 4520665 and MC 1791108, active with the FMCSA." },
      { title: "You talk to us", body: "The same people who quote your load dispatch it and keep you posted." },
      { title: "On the right side of LA", body: "Fontana puts us next to the Inland Empire's warehouses and the interstates out of state." },
      { title: "Easy to set up", body: "Brokers and shippers get our carrier packet when they ask for it." },
    ],
  },

  contact: {
    title: "Have a load? Let's move it.",
    lede: "Pickup, delivery, date and what you are shipping: that's all dispatch needs to quote it.",
    details: [
      { label: "Phone", value: "1-888-928-7499" },
      { label: "Email", value: "info@stonexlogisticsgroup.com" },
      { label: "Based in", value: "Fontana, CA 92335" },
    ],
  },

  labels: { quote: "Get a rate", call: "Call dispatch" },

  footerLocation: "Fontana, California.",
};

export default client;
