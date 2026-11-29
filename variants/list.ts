/**
 * Which clients have design variants, and their names, without the page
 * components. `proxy.ts` and the template route read this (it stays small
 * enough for the proxy bundle); `variants/index.ts` adds the pages.
 *
 * A client listed here has no page at its root: `/<slug>` redirects to the
 * first variant, `/<slug>/1`.
 */

/** The three shared designs (variants/shared), in switcher order. */
const SHARED = [
  { id: "1", name: "Panorama" },
  { id: "2", name: "Cotizador" },
  { id: "3", name: "Recorrido" },
];

export const VARIANT_LIST: Record<string, { id: string; name: string }[]> = {
  // Hand-built for Transportes K.
  Transportes_K: [
    { id: "1", name: "Galería" },
    { id: "2", name: "Boleto" },
    { id: "3", name: "Ruta" },
  ],
  Lites_Logistics: [
    { id: "1", name: "Guía" },
    { id: "2", name: "Salidas" },
    { id: "3", name: "Mundo" },
  ],
  Transportes_DASA: [
    { id: "1", name: "Flota" },
    { id: "2", name: "Carretera" },
    { id: "3", name: "Planta" },
  ],
  REF_Logistics: [
    { id: "1", name: "Control" },
    { id: "2", name: "Red" },
    { id: "3", name: "Nombre" },
  ],
  MN_Trucking: [
    { id: "1", name: "24 horas" },
    { id: "2", name: "Bodega" },
    { id: "3", name: "Frontera" },
  ],
  BrokerMx: [
    { id: "1", name: "Pedimento" },
    { id: "2", name: "Puertos" },
    { id: "3", name: "Lista" },
  ],
  // The shared designs (variants/shared), filled from variants/<slug>/spec.ts.
  Reliance_Express: SHARED,
};

export const hasVariants = (slug: string) => slug in VARIANT_LIST;
