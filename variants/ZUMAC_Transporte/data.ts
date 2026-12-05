import client from "@/clients/ZUMAC_Transporte";

/**
 * What the three ZUMAC Transporte variants share. Facts from
 * clients/ZUMAC_Transporte.ts and their site (transporte.gpozumac.com: the
 * fleet carousel, the Seguridad page, the contact footer).
 *
 * Photos in public/clients/ZUMAC_Transporte/photos/:
 *  - their own, from their site: fleet (bus, van and sedan together),
 *    bus-staff (a bus at a corporate building), sedan (executive sedan at
 *    dusk), van-beach, and the seven unit cut-outs with the ZUMAC logo on
 *    them (u-*.webp, transparent, 567×340);
 *  - Unsplash (free licence): acueducto (the Querétaro aqueduct by day),
 *    acueducto-noche (the aqueduct at night, with light trails), bernal
 *    (Peña de Bernal over the town).
 */
export { client };

export const LOGO = { src: "/clients/ZUMAC_Transporte/logo.png", width: 700, height: 223 };
export const LOGO_LIGHT = { src: "/clients/ZUMAC_Transporte/logo-light.png", width: 700, height: 223 };

export const PHONE = "442 592 0681";
export const PHONE_HREF = "tel:+524425920681";
export const EMAIL = "laura.gutierrez@gpozumac.com";
export const ADDRESS = "Av. Plan de San Luis 17, El Romerillal, 76118 Santiago de Querétaro, Qro.";
export const HOURS = "Todos los días, de 8:00 a 20:00";

export const photo = (name: string) => `/clients/ZUMAC_Transporte/photos/${name}.webp`;

export type ServiceId = "personal" | "turismo" | "ejecutivo";

export const SERVICE_NAMES: Record<ServiceId, string> = {
  personal: "Transporte de personal",
  turismo: "Transporte turístico",
  ejecutivo: "Transporte ejecutivo",
};

/** Each service's advantages, as their service pages list them. */
export const SERVICE_POINTS: Record<ServiceId, string[]> = {
  personal: [
    "Póliza de responsabilidad civil independiente al seguro de cobertura amplia de todas las unidades.",
    "Confianza, seguridad y servicio.",
  ],
  turismo: ["Máximo confort y comodidad en todas las unidades.", "Flexibilidad en rutas.", "Confianza, seguridad y servicio."],
  ejecutivo: ["Atención personalizada.", "Calidad premium en el servicio.", "Sedanes ejecutivos y SUV a tu medida."],
};

export type Unit = { id: string; name: string; seats: number; services: ServiceId[] };

/** Their fleet carousel, smallest first: model, capacity and the services it runs. */
export const FLEET: Unit[] = [
  { id: "vento", name: "Volkswagen Vento", seats: 3, services: ["ejecutivo"] },
  { id: "expedition", name: "Ford Expedition", seats: 7, services: ["ejecutivo"] },
  { id: "urvan", name: "Nissan Urvan", seats: 14, services: ["turismo", "personal"] },
  { id: "hiace", name: "Toyota Hiace", seats: 14, services: ["turismo", "personal"] },
  { id: "crafter", name: "Volkswagen Crafter", seats: 20, services: ["turismo", "personal"] },
  { id: "sprinter", name: "Mercedes-Benz Sprinter", seats: 22, services: ["turismo", "personal"] },
  { id: "camion", name: "Camión Volkswagen", seats: 41, services: ["turismo", "personal"] },
];

export const unitPhoto = (u: Unit) => photo(`u-${u.id}`);

/**
 * The unit for a group: the smallest one of that service that fits
 * everyone, or as many of the largest as the group needs.
 */
export function pickUnit(service: ServiceId, people: number) {
  const units = FLEET.filter((u) => u.services.includes(service));
  const fit = units.find((u) => u.seats >= people);
  if (fit) return { unit: fit, count: 1 };
  const largest = units[units.length - 1];
  return { unit: largest, count: Math.ceil(people / largest.seats) };
}

/** Their Seguridad page, units half. */
export const UNIT_SAFETY = [
  { term: "GPS", detail: "Rastreo 24/7 en todas las unidades." },
  { term: "Respuesta inmediata", detail: "En caso de imprevistos o accidentes." },
  { term: "Control de velocidad", detail: "En cada unidad, en cada viaje." },
  { term: "Extintor y botiquín", detail: "Renovados antes de su fecha de caducidad." },
  { term: "Taller propio", detail: "Mantenimiento preventivo y correctivo." },
  { term: "Seguro de cobertura amplia", detail: "En todas las unidades, con protección al pasajero." },
];

/** Their Seguridad page, drivers half. */
export const DRIVER_CHECKS = [
  { term: "Filtro por perfil", detail: "Reclutamiento con altos estándares de calidad." },
  { term: "Entrevista presencial", detail: "Con nuestro personal de reclutamiento." },
  { term: "Estudios psicométricos y psicológicos", detail: "Para todos nuestros conductores." },
  { term: "Estudio socioeconómico", detail: "Para cada conductor." },
  { term: "Mecánica básica", detail: "Todos nuestros conductores la conocen." },
  { term: "Antidoping", detail: "Exámenes médicos y test de sustancias." },
  { term: "Manejo teórico y práctico", detail: "Examen de manejo en sus dos partes." },
];
