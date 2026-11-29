import client from "@/clients/Transportes_K";

/**
 * What the three Transportes K variants share. Every fact here comes from
 * `clients/Transportes_K.ts` (their site, Google Maps and their reply): the
 * venues on this season's listings, the two departure points, the rating and
 * the office. Nothing about dates, prices or artists: they did not publish
 * those, so the pages never promise them.
 */
export { client };

export type Venue = { name: string; place: string; kind: "recinto" | "festival" };

export const VENUES: Venue[] = [
  { name: "Palacio de los Deportes", place: "Ciudad de México", kind: "recinto" },
  { name: "Auditorio Nacional", place: "Ciudad de México", kind: "recinto" },
  { name: "Arena CDMX", place: "Ciudad de México", kind: "recinto" },
  { name: "Pepsi Center WTC", place: "Ciudad de México", kind: "recinto" },
  { name: "Estadio Fray Nano", place: "Ciudad de México", kind: "recinto" },
  { name: "Corona Capital", place: "Ciudad de México", kind: "festival" },
  { name: "Tecate Comuna", place: "Cholula, Puebla", kind: "festival" },
  { name: "Foro Cholula", place: "Cholula, Puebla", kind: "recinto" },
];

export const DEPARTURES = ["Querétaro", "San Juan del Río"] as const;
export type Departure = (typeof DEPARTURES)[number];

export const RATING = { stars: "4.5", reviews: "744" };

export const OFFICE = "Plaza Centro Sur, local 20, 2.º piso, Querétaro";
export const PHONE = "442 388 0859";
export const PHONE_HREF = "tel:+524423880859";
export const EMAIL = "contacto@transportesk.com.mx";

export const SLOGAN = "La experiencia comienza a bordo";
