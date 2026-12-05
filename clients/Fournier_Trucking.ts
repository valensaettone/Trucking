import type { Client } from "../lib/client";

// Fournier Trucking, Inc. (fourniertrucking.com): refrigerated LTL carrier and
// freight forwarder, family owned since the 1950s. Pickups in New York, New
// Jersey and Pennsylvania, delivered to eighteen states of the Midwest and the
// West (their own "Rates and Routes" map). Warehouse in East Rutherford, NJ;
// business office in Clearwater, MN. A forwarder working with long-term motor
// carriers, with no stated hiring need: no second door.
const client: Client = {
  slug: "Fournier_Trucking",
  locale: "en",
  lang: "en-US",
  name: "Fournier",
  legalName: "Fournier Trucking, Inc.",
  website: "https://fourniertrucking.com",

  // Their logo is a badge: white wordmark and black "Trucking" plate on its
  // own blue field, so it keeps its colours over dark backgrounds too.
  // Source is their site's JPG cropped to the plate, with a 1 px transparent
  // margin so build:brand keeps the white lettering instead of keying it out.
  logo: { width: 286, height: 122, onDark: "original" },
  // Their blue (#0063a4, 85% of the logo). Wide, heavy grotesk for a
  // long-haul refrigerated carrier.
  theme: { accent: "#0063a4", type: "industrial" },

  seo: {
    title: "Fournier Trucking, Inc. — Refrigerated LTL, East to West",
    description:
      "Family owned since the 1950s. Refrigerated LTL and truckload freight from New York, New Jersey and Pennsylvania to the Midwest and the West, with cooler storage and crossdock in East Rutherford, NJ.",
  },

  hero: {
    // Their "Rates and Routes" map: pickups in NY, NJ and PA (red), delivery
    // zones across the Midwest and the West (yellow). States without a named
    // city are labelled by state.
    media: {
      kind: "map",
      places: {
        nj: { label: "East Rutherford, NJ", lon: -74.1, lat: 40.83, base: true, side: "bottom" },
        ny: { label: "New York", lon: -75.5, lat: 42.9, side: "top" },
        pa: { label: "Pennsylvania", lon: -77.8, lat: 40.9, side: "left" },
        mn: { label: "Clearwater, MN", lon: -94.05, lat: 45.42, side: "top" },
        co: { label: "Colorado", lon: -105.5, lat: 39.0, side: "bottom" },
        mt: { label: "Montana", lon: -109.6, lat: 47.0, side: "top" },
        az: { label: "Arizona", lon: -111.7, lat: 34.3, side: "bottom" },
        wa: { label: "Washington", lon: -120.5, lat: 47.4, side: "left" },
        ca: { label: "California", lon: -119.5, lat: 37.2, side: "left" },
      },
      routes: [
        ["nj", "mn"],
        ["ny", "mt"],
        ["pa", "co"],
        ["nj", "wa"],
        ["pa", "az"],
        ["nj", "ca"],
      ],
    },
    label: "Fournier Trucking",
    eyebrow: "East Rutherford, New Jersey — United States",
    title: "Refrigerated LTL from the East Coast to the West",
    lede: "Fournier Trucking picks up in New York, New Jersey and Pennsylvania and delivers temperature-controlled freight across the Midwest and the West. Family owned and operated since the 1950s.",
    panels: [
      {
        label: "Cold chain",
        title: "Held at 33 °F, from our coolers to your dock",
        points: [
          {
            term: "Refrigerated coolers",
            detail: "Three temperature-controlled coolers in East Rutherford, NJ, with 350,000 cubic feet and racking.",
          },
          {
            term: "Temperature-controlled trailers",
            detail: "53-foot trailers with air-ride suspension, so product arrives as it was loaded.",
          },
        ],
      },
      {
        label: "Routes",
        title: "Established East to West delivery zones",
        points: [
          {
            term: "One pallet or a truckload",
            detail: "LTL and truckload service on consistent routes, with combined shipments that lower your cost.",
          },
          {
            term: "2-day team service",
            detail: "Available on our delivery zones for freight that cannot wait.",
          },
        ],
      },
    ],
    closing: {
      label: "Dispatch",
      title: "Call dispatch for a quote",
      lede: "Large and small, last-minute and unusual orders at competitive rates. Our multi-lingual dispatch team knows the routes.",
    },
  },

  services: {
    eyebrow: "What we haul",
    titleMark: "Perishables",
    titleRest: "and dry freight, moved and stored cold",
    lede: "Refrigerated LTL and truckload freight from the Northeast to the Midwest and the West, backed by our own cooler warehouse in New Jersey.",
    items: [
      {
        title: "Refrigerated LTL",
        body: "Share a temperature-controlled trailer heading west. We combine shipments, so you pay for the space your pallets use.",
        tags: ["Held at 33 °F", "One pallet and up"],
      },
      {
        title: "Truckload service",
        body: "A full 53-foot temperature-controlled trailer for your freight, on our established East to West routes.",
        tags: ["53-foot trailers", "Air-ride suspension"],
      },
      {
        title: "Freight forwarding",
        body: "We understand the market requirements for perishables and coordinate your shipment with motor carriers we have worked with for years.",
        tags: ["Perishables", "Long-term carriers"],
      },
      {
        title: "Dry freight",
        body: "Non-perishable goods travel on the same routes and with the same dispatch team as our refrigerated loads.",
        tags: ["Same routes", "Same dispatch"],
      },
      {
        title: "Crossdock and storage",
        body: "Racked cooler space in East Rutherford, NJ for crossdock or storage while your load is consolidated.",
        tags: ["Cooler racking", "10 loading docks"],
      },
      {
        title: "2-day team service",
        body: "Team drivers on our delivery zones when your freight has to arrive in two days.",
        tags: ["Team drivers", "Delivery zones"],
      },
    ],
    feature: {
      title: "Our East Rutherford warehouse",
      body: "Three temperature-controlled coolers totaling 350,000 cubic feet, three certified scales, ten loading docks and one ground-level door, with racking to speed up the crossdock.",
      tags: ["350,000 cu ft", "3 certified scales", "Ground-level door"],
    },
  },

  why: {
    title: "Honest, reliable and trustworthy since the 1950s",
    lede: "A family-owned carrier whose customers stay for years because perishable product arrives in perfect condition.",
    pillars: [
      {
        title: "Family owned and operated",
        body: "The same family has run Fournier Trucking since the 1950s, with personalized service on every shipment.",
      },
      {
        title: "We know perishables",
        body: "Freight is held at 33 °F in our coolers and during transport, so your product arrives in good condition.",
      },
      {
        title: "Dispatch that knows the map",
        body: "A multi-lingual dispatch team with superior geographical knowledge gets your order to its destination as quickly as possible.",
      },
      {
        title: "Lower cost by combining",
        body: "As a freight forwarder we consolidate shipments, so you are not paying for a trailer you do not fill.",
      },
    ],
  },

  contact: {
    title: "You can trust us with your business.",
    lede: "Tell us what you ship, where it picks up and where it goes. Dispatch will come back with a rate, confirmed once it is re-weighed on our certified scales.",
    details: [
      { label: "Warehouse & dispatch", value: "450 Murray Hill Parkway, East Rutherford, NJ 07073" },
      { label: "Toll free", value: "1-800-621-8066" },
      { label: "Business office", value: "P.O. Box 39, Clearwater, MN 55320" },
    ],
  },

  labels: { quote: "Get a quote", call: "Call dispatch" },

  footerLocation: "East Rutherford, New Jersey.",
};

export default client;
