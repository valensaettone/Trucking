import client from "@/clients/Transportes_DASA";

/**
 * What the three DASA variants share. Facts from clients/Transportes_DASA.ts
 * (their site, Google Maps, their reply). Photos: their own 1-tonne unit
 * from transportesdasa.com.mx (`propio`) and Unsplash (free licence) in
 * public/clients/Transportes_DASA/photos/.
 */
export { client };

export const LOGO = { src: "/clients/Transportes_DASA/logo.png", width: 455, height: 145 };
export const LOGO_LIGHT = { src: "/clients/Transportes_DASA/logo-light.png", width: 455, height: 145 };

export const PHONE = "81 3583 5069";
export const PHONE_HREF = "tel:+528135835069";
export const WHATSAPP = "https://wa.me/528135835069";
export const EMAIL = "info@transportesdasa.com.mx";
export const OFFICE = "Senda de la Alegría 6039, Villa Las Fuentes, Monterrey";

export const photo = (name: string) => `/clients/Transportes_DASA/photos/${name}.webp`;

/**
 * Their corridors out of Monterrey. Distances are approximate road
 * distances from Monterrey, rounded, and always shown with "≈".
 */
export const LANES = [
  { city: "Torreón", region: "Zona Lagunera", km: 330 },
  { city: "Durango", region: "Zona Lagunera", km: 590 },
  { city: "San Luis Potosí", region: "Bajío Industrial", km: 520 },
  { city: "Querétaro", region: "Bajío Industrial", km: 700 },
  { city: "Chihuahua", region: "Norte y Frontera", km: 800 },
  { city: "Cd. Juárez", region: "Norte y Frontera", km: 1150 },
];

/** The equipment they name, with typical lengths for the scale drawing. */
export const UNITS = [
  {
    id: "ligera",
    name: "Unidad de 1 tonelada",
    short: "1 t",
    meters: 5.3,
    use: "Envíos ligeros y entregas en ciudad.",
    photo: "propio",
    alt: "Una camioneta de 1 tonelada de Transportes DASA, con su logo en la puerta",
    own: true,
  },
  {
    id: "c48",
    name: "Caja de 48′",
    short: "48′",
    meters: 14.6,
    use: "Carga industrial y componentes en rutas largas.",
    photo: "tractocamion",
    alt: "Un tractocamión con su caja en carretera",
    own: false,
  },
  {
    id: "c53",
    name: "Caja de 53′",
    short: "53′",
    meters: 16.2,
    use: "El mayor volumen por viaje, para carga automotriz.",
    photo: "tractocamion",
    alt: "Un tractocamión con su caja en carretera",
    own: false,
  },
] as const;

export const SERVICES = client.services.items;
export const FEATURE = client.services.feature;
export const WHY = client.why;
export const JOIN = client.join!;
