import client from "@/clients/REF_Logistics";

/**
 * What the three REF variants share. Facts from clients/REF_Logistics.ts
 * (their site, Google Maps, their reply: "somos una empresa de logística,
 * pero no somos asset based"). Photos from Unsplash (free licence) in
 * public/clients/REF_Logistics/photos/; `campos-ref` is the aerial photo
 * with REF's logo printed on the trailer (scripts in the session notes).
 */
export { client };

export const LOGO = { src: "/clients/REF_Logistics/logo.png", width: 621, height: 234 };

export const PHONE = "81 1080 0122";
export const PHONE_2 = "81 2357 1571";
export const PHONE_HREF = "tel:+528110800122";
export const EMAIL = "admin@reflogistics.com.mx";
export const OFFICE = "Av. Alfonso Reyes 316, Contry San Juanito, Monterrey";

export const photo = (name: string) => `/clients/REF_Logistics/photos/${name}.webp`;

export const SERVICES = [
  ...client.services.items.map((s) => ({ title: s.title, body: s.body, tags: s.tags })),
  client.services.feature,
];

export const PILLARS = client.why.pillars;

/** What REF does at each stage of a load, from their services. */
export const STAGES = [
  {
    name: "Solicitud",
    title: "Nos cuentas qué mover",
    body: "Qué necesitas mover, desde dónde y hacia dónde. Con eso te proponemos la mejor opción en tiempo y costo.",
  },
  {
    name: "Asignación",
    title: "El transportista correcto",
    body: "Elegimos de nuestra red al transportista confiable para tu carga, por seguridad y por costo.",
  },
  {
    name: "Recolección",
    title: "Coordinación operativa",
    body: "Coordinamos la recolección y damos seguimiento a cada carga desde la asignación.",
  },
  {
    name: "Tránsito",
    title: "Nacional, cruce o marítimo",
    body: "Transporte terrestre por todo México, cruce internacional de principio a fin y embarques marítimos.",
  },
  {
    name: "Entrega",
    title: "Control hasta el destino",
    body: "Seguimiento hasta la entrega, para que tengas control y respuesta en cada embarque.",
  },
];
