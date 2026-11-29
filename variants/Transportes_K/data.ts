import client from "@/clients/Transportes_K";

/**
 * What the three Transportes K variants share. Every fact here comes from
 * `clients/Transportes_K.ts` (their site, Google Maps and their reply): the
 * venues on this season's listings, the two departure points, the rating and
 * the office. Nothing about dates, prices or artists: they did not publish
 * those, so the pages never promise them.
 */
export { client };

export type Venue = {
  name: string;
  place: string;
  kind: "recinto" | "festival";
  /** `public/clients/Transportes_K/venues/<photo>.webp`, from Wikimedia Commons. */
  photo: string;
  /** What the photo actually shows (it is not always the venue itself). */
  alt: string;
  /** Author and licence, as Commons requires. */
  credit: string;
};

// Photos: free-licensed files from Wikimedia Commons, resized to 1200 px.
// Commons has no usable photo of Estadio Fray Nano (only a political event)
// and only close-ups of one artist at Tecate Comuna, so those use a view of
// the city and of Cholula instead, and their alt text says so.
export const VENUES: Venue[] = [
  { name: "Palacio de los Deportes", place: "Ciudad de México", kind: "recinto", photo: "palacio", alt: "La cúpula del Palacio de los Deportes", credit: "Palacio de los Deportes, Wikimedia Commons, CC BY-SA 3.0" },
  { name: "Auditorio Nacional", place: "Ciudad de México", kind: "recinto", photo: "auditorio", alt: "Fachada del Auditorio Nacional", credit: "Auditorio Nacional, ProtoplasmaKid, CC BY-SA 4.0" },
  { name: "Arena CDMX", place: "Ciudad de México", kind: "recinto", photo: "arena", alt: "La Arena Ciudad de México iluminada de noche", credit: "Arena CDMX, Santix1988, CC BY-SA 3.0" },
  { name: "Pepsi Center WTC", place: "Ciudad de México", kind: "recinto", photo: "pepsi", alt: "El escenario del Pepsi Center WTC durante un concierto", credit: "Pepsi Center WTC, ArribalaLuna, CC BY-SA 4.0" },
  { name: "Estadio Fray Nano", place: "Ciudad de México", kind: "recinto", photo: "fray-nano", alt: "Vista aérea de la Ciudad de México", credit: "Vista de la Ciudad de México, ProtoplasmaKid, CC BY 4.0" },
  { name: "Corona Capital", place: "Ciudad de México", kind: "festival", photo: "corona", alt: "El letrero de entrada del Corona Capital de noche", credit: "Corona Capital, B.jars, CC BY-SA 4.0" },
  { name: "Tecate Comuna", place: "Cholula, Puebla", kind: "festival", photo: "tecate-comuna", alt: "Vista de Cholula, Puebla", credit: "Cholula, Diego Delso, CC BY-SA 3.0" },
  { name: "Foro Cholula", place: "Cholula, Puebla", kind: "recinto", photo: "foro-cholula", alt: "La Gran Pirámide de Cholula", credit: "Gran Pirámide de Cholula, Diego Delso, CC BY-SA 3.0" },
];

export const DEPARTURES = ["Querétaro", "San Juan del Río"] as const;
export type Departure = (typeof DEPARTURES)[number];

export const RATING = { stars: "4.5", reviews: "744" };

export const OFFICE = "Plaza Centro Sur, local 20, 2.º piso, Querétaro";
export const PHONE = "442 388 0859";
export const PHONE_HREF = "tel:+524423880859";
export const EMAIL = "contacto@transportesk.com.mx";

export const SLOGAN = "La experiencia comienza a bordo";
