/**
 * Which clients have bespoke design variants, and their names, without the
 * page components. `proxy.ts` and the template route read this (it stays
 * small enough for the proxy bundle); `variants/index.ts` adds the pages.
 *
 * A client listed here has no page at its root: `/<slug>` redirects to the
 * first variant, `/<slug>/1`.
 */
export const VARIANT_LIST: Record<string, { id: string; name: string }[]> = {
  Transportes_K: [
    { id: "1", name: "Galería" },
    { id: "2", name: "Boleto" },
    { id: "3", name: "Ruta" },
  ],
};

export const hasVariants = (slug: string) => slug in VARIANT_LIST;
