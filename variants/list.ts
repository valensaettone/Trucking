/**
 * Which clients have design variants, and their names, without the page
 * components. `proxy.ts` and the build check read this (it stays small
 * enough for the proxy bundle); `variants/index.ts` adds the pages.
 *
 * Every client has its three designs here: `/<slug>` has no page and
 * redirects to the first one, `/<slug>/1`.
 */
export const VARIANT_LIST: Record<string, { id: string; name: string }[]> = {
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
  Reliance_Express: [
    { id: "1", name: "Cinema" },
    { id: "2", name: "Dispatch" },
    { id: "3", name: "Toronto" },
  ],
  Fournier_Trucking: [
    { id: "1", name: "33 °F" },
    { id: "2", name: "Trailer" },
    { id: "3", name: "Since the 1950s" },
  ],
  ZUMAC_Transporte: [
    { id: "1", name: "Asientos" },
    { id: "2", name: "Vigilada" },
    { id: "3", name: "Querétaro" },
  ],
  Stonex: [
    { id: "1", name: "Tender" },
    { id: "2", name: "Door" },
    { id: "3", name: "Inland Empire" },
  ],
};

export const hasVariants = (slug: string) => slug in VARIANT_LIST;
