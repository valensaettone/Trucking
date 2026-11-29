import client from "@/clients/BrokerMx";
import type { HeroMap } from "@/lib/client";

/**
 * What the three BrokerMx variants share. Facts from clients/BrokerMx.ts
 * (their site, Google Maps, their reply). Photos from Unsplash (free
 * licence) in public/clients/BrokerMx/photos/; they show ports in general,
 * never captioned as a specific Mexican port.
 */
export { client };

export const MAP = client.hero.media as HeroMap;

export const LOGO = { src: "/clients/BrokerMx/logo.png", width: 570, height: 198 };
export const LOGO_LIGHT = { src: "/clients/BrokerMx/logo-light.png", width: 570, height: 198 };

export const PHONE = "+52 442 104 4017";
export const PHONE_HREF = "tel:+524421044017";
export const EMAIL = "contact@brokermx.com";
export const OFFICE = "Blvd. Bernardo Quintana 300, Centro Sur, Querétaro";

export const photo = (name: string) => `/clients/BrokerMx/photos/${name}.webp`;

export const SERVICES = client.services.items;
export const FEATURE = client.services.feature;
export const WHY = client.why;

/** Where their imports enter Mexico, as their site lists them. */
export const ENTRIES = [
  { id: "zlo", name: "Manzanillo", kind: "Puerto del Pacífico" },
  { id: "ver", name: "Veracruz", kind: "Puerto del Golfo" },
  { id: "atm", name: "Altamira", kind: "Puerto del Golfo" },
  { id: "lrd", name: "Laredo", kind: "Frontera norte" },
];

export const AIRPORTS = ["Ciudad de México", "Toluca", "Querétaro", "Monterrey"];

/** The steps of an import they take care of, from their services. */
export const STEPS = [
  { id: "padron", name: "Padrón de importadores", body: "Registro y cumplimiento para importar en regla." },
  { id: "clasificacion", name: "Clasificación arancelaria", body: "La fracción correcta desde el primer embarque." },
  { id: "transporte", name: "Logística internacional", body: "Transporte aéreo, marítimo y terrestre desde las principales rutas globales." },
  { id: "despacho", name: "Despacho aduanal", body: "Procesos aduanales eficientes, legales y en regla." },
  { id: "almacen", name: "Almacenaje y depósito fiscal", body: "Almacenamiento seguro y visibilidad de inventario." },
  { id: "distribucion", name: "Distribución nacional", body: "Del puerto, la frontera o el aeropuerto hasta tu destino final." },
];
