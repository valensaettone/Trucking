import client from "@/clients/Lites_Logistics";
import type { HeroMap } from "@/lib/client";

/**
 * What the three Lites variants share. Facts from clients/Lites_Logistics.ts
 * (their site, Google Maps, their reply). Photos from Unsplash (free licence)
 * in public/clients/Lites_Logistics/photos/.
 */
export { client };

export const MAP = client.hero.media as HeroMap;

export const LOGO = { src: "/clients/Lites_Logistics/logo.png", width: 700, height: 79 };
export const LOGO_LIGHT = { src: "/clients/Lites_Logistics/logo-light.png", width: 700, height: 79 };

export const WHATSAPP = "https://wa.me/528115399992";
export const WHATSAPP_TEXT = "+52 811 539 9992";
export const EMAIL = "d.licea@lites.com.mx";
export const OFFICE = "Av. Eugenio Garza Sada 3820, int. 801, Monterrey, N.L.";

export const photo = (name: string) => `/clients/Lites_Logistics/photos/${name}.webp`;

export const MODES = ["Carga aérea", "Carga marítima", "Transporte terrestre", "On-Board Courier"] as const;

/** The destinations they name, with the airport or port code a label would print. */
export const ROUTES = [
  { city: "Nueva York", region: "Norteamérica", code: "NYC" },
  { city: "Madrid", region: "Europa", code: "MAD" },
  { city: "Shanghái", region: "Asia", code: "SHA" },
];

export const SERVICES = client.services.items;
export const FEATURE = client.services.feature;
export const WHY = client.why;
