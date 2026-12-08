import type { Client } from "./client";

/**
 * Interface text that is the same for every client in a language, worded so
 * it fits any business. Anything industry-specific (section labels, the
 * second door) lives in the client file; a default that still does not fit
 * is overridden with `client.labels`.
 */
const STRINGS = {
  en: {
    skip: "Skip to content",
    navServices: "Services",
    // Followed by the client name: "Why Reliance". Plain strings only, since
    // these cross into client components and functions cannot.
    why: "Why",
    navContact: "Contact",
    quote: "Request a quote",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "home",
    scroll: "Scroll",
    formName: "Full name",
    formPhone: "Phone",
    contactEyebrow: "Get started",
    call: "Call us",
    footerNav: "Footer",
    primaryNav: "Primary",
    preview: "Website proposal by",
    // Design switcher. {n}, {id} and {name} are filled in by the component.
    variantLabel: "Design",
    variantAria: "Design proposals: {n} versions",
    variantHintTitle: "There are {n} design proposals",
    variantHintNext: "See {id}: {name}",
  },
  es: {
    skip: "Saltar al contenido",
    navServices: "Servicios",
    why: "Por qué",
    navContact: "Contacto",
    quote: "Solicitar cotización",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    home: "inicio",
    scroll: "Desliza",
    formName: "Nombre completo",
    formPhone: "Teléfono",
    contactEyebrow: "Empecemos",
    call: "Llamar",
    footerNav: "Pie de página",
    primaryNav: "Principal",
    preview: "Propuesta de sitio web por",
    variantLabel: "Propuesta",
    variantAria: "Propuestas de diseño: {n} versiones",
    variantHintTitle: "Hay {n} propuestas de diseño",
    variantHintNext: "Mira la {id}: {name}",
  },
} as const;

export type Strings = Record<keyof (typeof STRINGS)["en"], string>;

/** The language's interface text, with any client-specific wording on top. */
export const stringsFor = (client: Client): Strings => ({
  ...STRINGS[client.locale],
  ...client.labels,
});
