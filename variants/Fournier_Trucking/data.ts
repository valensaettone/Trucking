import client from "@/clients/Fournier_Trucking";

/**
 * What the three Fournier Trucking variants share, in English like their
 * page. Facts from clients/Fournier_Trucking.ts and their site
 * (fourniertrucking.com: temperature policy, warehouse, routes, testimonials).
 *
 * Photos in public/clients/Fournier_Trucking/photos/:
 *  - their own, from fourniertrucking.com (small originals, 941×182 banners
 *    and one 327 px shot): fleet-yard, fleet-row, tractor, cooler,
 *    cooler-aisle, forklift, warehouse (450 Murray Hill Parkway);
 *  - Unsplash (free licence): snow-run, west-plains, and trailers-fournier,
 *    which has their logo on the rear doors (scripts/brand-photo.mjs) and
 *    another carrier's name blurred out.
 */
export { client };

export const LOGO = { src: "/clients/Fournier_Trucking/logo.png", width: 286, height: 122 };

export const PHONE = "1-800-621-8066";
export const PHONE_HREF = "tel:+18006218066";
export const WAREHOUSE = "450 Murray Hill Parkway, East Rutherford, NJ 07073";
export const OFFICE = "P.O. Box 39, Clearwater, MN 55320";

export const photo = (name: string) => `/clients/Fournier_Trucking/photos/${name}.webp`;

export const SERVICES = client.services.items;
export const FEATURE = client.services.feature;
export const WHY = client.why;
export const MAP = client.hero.media.kind === "map" ? client.hero.media : null;

/** Pickup states (red on their routes map). */
export const PICKUP = ["New York", "New Jersey", "Pennsylvania"];

/** Delivery zones (yellow on their routes map), west to east by region. */
export const DELIVERY = [
  "Washington", "Oregon", "California", "Idaho", "Nevada", "Arizona",
  "Montana", "Wyoming", "Utah", "Colorado", "New Mexico",
  "North Dakota", "South Dakota", "Nebraska", "Kansas",
  "Minnesota", "Iowa", "Missouri",
];

/**
 * Their published testimonials, word for word except one typo fixed
 * ("has not only be reliable" -> "been").
 */
export const TESTIMONIALS = [
  {
    quote:
      "Fournier Trucking has handled our refrigerated trucking needs with ease and efficiency. Our perishable product always arrives to its destination in perfect condition.",
    name: "Shaleena",
    role: "Old Chatham, shipper",
  },
  {
    quote:
      "Fournier is very responsive to our needs as a company. It's that kind of versatility as a partner that helps our business run a lot more smoothly.",
    name: "Dan",
    role: "Provvista, consignee",
  },
  {
    quote:
      "We have used Fournier Trucking exclusively for our East to West freight for the last five years. Their service has not only been reliable and fairly priced, but their team is always courteous and reasonable and willing to listen to our needs and issues when they occasionally arise.",
    name: "Richard De Gaetano",
    role: "Purchasing Manager, Italfoods, Inc.",
  },
  {
    quote:
      "Classic Provisions has been working with Fournier Trucking since 2002. They are honest and care about our products as much as we do, and deliver when they say they will. Fournier demonstrates repeatedly that they can move fragile, time sensitive and hard-to-find products safely. Fournier is the best; why would we use anyone else?",
    name: "Sally Z. Witham",
    role: "President/Owner, Classic Provisions Inc.",
  },
];
