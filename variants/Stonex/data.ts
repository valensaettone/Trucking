import client from "@/clients/Stonex";

/**
 * What the three Stonex variants share, in English like their market. Facts
 * from clients/Stonex.ts: their site was offline, so everything here is the
 * public record (USDOT, MC, Fontana) and their contact from machine-gun-api.
 *
 * Photos in public/clients/Stonex/photos/ (Unsplash, free licence):
 *  - freeway: a Los Angeles freeway with the snowed San Gabriel Mountains;
 *  - port: the Port of Long Beach from the air;
 *  - trailer-stonex: a plain black curtain-side trailer with their badge
 *    printed on it (scripts/brand-photo.mjs);
 *  - dusk: a conventional tractor-trailer on the highway at sundown;
 *  - dock-night: two trucks at a warehouse dock at night.
 */
export { client };

export const LOGO = { src: "/clients/Stonex/logo.png", width: 360, height: 360 };

export const PHONE = "1-888-928-7499";
export const PHONE_HREF = "tel:+18889287499";
export const EMAIL = "info@stonexlogisticsgroup.com";
export const BASE = "Fontana, CA 92335";
export const USDOT = "4520665";
export const MC = "1791108";

export const photo = (name: string) => `/clients/Stonex/photos/${name}.webp`;

export const SERVICES = client.services.items;
export const WHY = client.why;

/** What a broker asks for before booking a new carrier. */
export const PACKET = [
  { term: "Operating authority", detail: `MC ${MC} and USDOT ${USDOT}, active with the FMCSA.` },
  { term: "Certificate of insurance", detail: "On request, with you as certificate holder." },
  { term: "W-9", detail: "Signed and current, for your accounts payable." },
  { term: "Signed carrier agreement", detail: "Your broker-carrier agreement, signed and sent back." },
];

/**
 * Where Fontana sits, by road (approximate driving miles). Geography, not
 * lanes the company claims to run.
 */
export const FROM_FONTANA = [
  { to: "Port of Long Beach", road: "I-10 · I-710", miles: 60 },
  { to: "Las Vegas, NV", road: "I-15", miles: 220 },
  { to: "Phoenix, AZ", road: "I-10", miles: 320 },
  { to: "Bay Area, CA", road: "I-5", miles: 410 },
];
