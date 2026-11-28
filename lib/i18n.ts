import type { Client } from "./client";

/** Interface text that is the same for every client in a language. */
const STRINGS = {
  en: {
    skip: "Skip to content",
    navServices: "Services",
    navDrivers: "Drivers",
    // Followed by the client name: "Why Reliance". Plain strings only, since
    // these cross into client components and functions cannot.
    why: "Why",
    navContact: "Contact",
    quote: "Get a Quote",
    apply: "Apply to drive",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "home",
    scroll: "Scroll",
    railCoverage: "Coverage",
    railPerformance: "Performance",
    railClosing: "Partnership",
    eyebrowCoverage: "01 — Coverage",
    eyebrowPerformance: "02 — Performance",
    eyebrowClosing: "03 — Partnership",
    servicesEyebrow: "What we move",
    driversEyebrow: "Drive with us",
    driversFormTitle: "Apply in under a minute",
    driversFormName: "Full name",
    driversFormPhone: "Phone",
    driversFormExperience: "Years of experience",
    driversFormSubmit: "Send application",
    contactEyebrow: "Get started",
    call: "Call dispatch",
    footerNav: "Footer",
    primaryNav: "Primary",
    preview: "Website proposal by",
  },
  es: {
    skip: "Saltar al contenido",
    navServices: "Servicios",
    navDrivers: "Operadores",
    why: "Por qué",
    navContact: "Contacto",
    quote: "Cotizar envío",
    apply: "Postúlate como operador",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    home: "inicio",
    scroll: "Desliza",
    railCoverage: "Cobertura",
    railPerformance: "Desempeño",
    railClosing: "Alianza",
    eyebrowCoverage: "01 — Cobertura",
    eyebrowPerformance: "02 — Desempeño",
    eyebrowClosing: "03 — Alianza",
    servicesEyebrow: "Lo que movemos",
    driversEyebrow: "Maneja con nosotros",
    driversFormTitle: "Postúlate en menos de un minuto",
    driversFormName: "Nombre completo",
    driversFormPhone: "Teléfono",
    driversFormExperience: "Años de experiencia",
    driversFormSubmit: "Enviar postulación",
    contactEyebrow: "Empecemos",
    call: "Llamar",
    footerNav: "Pie de página",
    primaryNav: "Principal",
    preview: "Propuesta de sitio web por",
  },
} as const;

export type Strings = Record<keyof (typeof STRINGS)["en"], string>;

/** The language's interface text, with any client-specific wording on top. */
export const stringsFor = (client: Client): Strings => ({
  ...STRINGS[client.locale],
  ...client.labels,
});
