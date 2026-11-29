import type { ComponentType } from "react";

import { VARIANT_LIST } from "./list";
import TKGaleria from "./Transportes_K/galeria";
import TKBoleto from "./Transportes_K/boleto";
import TKRuta from "./Transportes_K/ruta";

/**
 * Alternative designs of a client's proposal, each one built for that company
 * alone rather than filled into the shared template. They live at
 * `/<slug>/<n>`, a switcher on each lets the prospect compare them, and the
 * client's root `/<slug>` redirects to the first one (see `list.ts`).
 */
export type Variant = {
  /** URL segment: "1", "2", "3". */
  id: string;
  /** Short name shown in the switcher. */
  name: string;
  Page: ComponentType;
};

/** Page component per `<slug>/<id>`, for every entry in `VARIANT_LIST`. */
const PAGES: Record<string, ComponentType> = {
  "Transportes_K/1": TKGaleria,
  "Transportes_K/2": TKBoleto,
  "Transportes_K/3": TKRuta,
};

export const VARIANTS: Record<string, Variant[]> = Object.fromEntries(
  Object.entries(VARIANT_LIST).map(([slug, list]) => [
    slug,
    list.map((v) => {
      const Page = PAGES[`${slug}/${v.id}`];
      if (!Page) throw new Error(`Variant ${slug}/${v.id} has no page in variants/index.ts`);
      return { ...v, Page };
    }),
  ]),
);

export function getVariant(slug: string, id: string) {
  return VARIANTS[slug]?.find((v) => v.id === id);
}
