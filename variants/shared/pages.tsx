import type { ComponentType } from "react";

import Cotizador from "./cotizador";
import LaneMap from "./lane-map";
import Panorama from "./panorama";
import Recorrido from "./recorrido";
import type { Spec } from "./spec";

/**
 * The three shared designs for one company, in switcher order:
 * 1 Panorama, 2 Cotizador, 3 Recorrido.
 */
export function pagesFor(spec: Spec): [ComponentType, ComponentType, ComponentType] {
  const c = spec.centerpiece;
  const map = c.kind === "map" ? <LaneMap map={c.map} width={720} height={560} label={c.caption} /> : null;

  function Uno() {
    return <Panorama spec={spec} />;
  }
  function Dos() {
    return <Cotizador spec={spec} map={map} />;
  }
  function Tres() {
    return <Recorrido spec={spec} />;
  }
  return [Uno, Dos, Tres];
}

/** Switcher names of the shared designs. */
export const SHARED_NAMES = ["Panorama", "Cotizador", "Recorrido"] as const;
