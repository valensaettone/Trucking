import client from "@/clients/MN_Trucking";

/**
 * What the three MN Trucking variants share. Facts from
 * clients/MN_Trucking.ts (their site, Google Maps, their reply). Photos from
 * Unsplash (free licence) in public/clients/MN_Trucking/photos/;
 * `bodega-mn` has their logo painted on the warehouse wall
 * (scripts/brand-photo.mjs).
 */
export { client };

export const LOGO = { src: "/clients/MN_Trucking/logo.png", width: 215, height: 100 };
export const LOGO_LIGHT = { src: "/clients/MN_Trucking/logo-light.png", width: 215, height: 100 };

export const PHONE = "664 624 7191";
export const PHONE_HREF = "tel:+526646247191";
export const OFFICE = "Av. Murúa Martínez 1000, int. E, Campestre Murúa, Tijuana";

export const photo = (name: string) => `/clients/MN_Trucking/photos/${name}.webp`;

export const SERVICES = client.services.items;
export const FEATURE = client.services.feature;
export const WHY = client.why;
export const JOIN = client.join!;

export const UNITS = ["Tractocamión", "Tráiler", "Rabón", "Panel", "Caja seca"];
