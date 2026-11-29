import type { ComponentType } from "react";

import TKGaleria from "./Transportes_K/galeria";
import TKBoleto from "./Transportes_K/boleto";
import TKRuta from "./Transportes_K/ruta";

/**
 * Alternative designs of a client's proposal, each one built for that company
 * alone rather than filled into the shared template. They live at
 * `/<slug>/<n>` next to the template page at `/<slug>`, and a switcher on
 * each lets the prospect compare them.
 */
export type Variant = {
  /** URL segment: "1", "2", "3". */
  id: string;
  /** Short name shown in the switcher. */
  name: string;
  Page: ComponentType;
};

export const VARIANTS: Record<string, Variant[]> = {
  Transportes_K: [
    { id: "1", name: "Galería", Page: TKGaleria },
    { id: "2", name: "Boleto", Page: TKBoleto },
    { id: "3", name: "Ruta", Page: TKRuta },
  ],
};

export function getVariant(slug: string, id: string) {
  return VARIANTS[slug]?.find((v) => v.id === id);
}
