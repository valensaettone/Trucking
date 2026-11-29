import type { HeroMap } from "@/lib/client";

import LaneMap from "../shared/lane-map";
import { ENTRIES, MAP } from "./data";
import PuertosView from "./puertos-view";

/*
 * BrokerMx 2 — Puertos.
 *
 * Server side of the "Puertos" variant: one map per entry point, each with
 * only that lane to Querétaro, projected at build time and handed to the
 * client view, which switches between them.
 */
export default function Puertos() {
  const maps = Object.fromEntries(
    ENTRIES.map((e) => {
      const only: HeroMap = {
        ...MAP,
        places: { [e.id]: MAP.places[e.id], qro: MAP.places.qro },
        routes: [[e.id, "qro"]],
        minSpan: 14,
      };
      return [e.id, <LaneMap key={e.id} map={only} width={720} height={560} label={`Ruta de ${e.name} a Querétaro`} />];
    }),
  );
  const all = <LaneMap map={MAP} width={720} height={560} label="Puertos y frontera hacia Querétaro" />;

  return <PuertosView maps={maps} all={all} />;
}
